// 출시 알림 신청 저장 — Vercel Node 서버 함수 (POST /api/signup)
// 방문자 브라우저 → 이 함수 → Supabase REST(signups 표). 서버 키는 환경 변수에만 있고 응답·로그에 내보내지 않는다.
// 요청: { email, wants_user_test, persona_hint, consent } · 응답: 201 저장 · 400 잘못된 입력 · 405 POST 아님 · 409 이미 신청 · 500 그 밖

const MAX_BODY_BYTES = 4096;
const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HINTS = new Set(["repeat", "explore"]);

function send(res, status, code) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(code ? { code } : {}));
}

/** 본문을 객체로 읽는다. 크기 초과 · 깨진 JSON 이면 null */
async function readBody(req) {
  const declared = Number(req.headers["content-length"]);
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;

  let raw = req.body;
  if (raw === undefined) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) return null;
      chunks.push(chunk);
    }
    raw = Buffer.concat(chunks).toString("utf8");
  }
  if (Buffer.isBuffer(raw)) raw = raw.toString("utf8");
  if (typeof raw === "string") {
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return null;
    try {
      raw = JSON.parse(raw);
    } catch {
      return null;
    }
  } else if (raw && typeof raw === "object") {
    if (Buffer.byteLength(JSON.stringify(raw)) > MAX_BODY_BYTES) return null;
  }
  return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : null;
}

/** 검사를 통과하면 저장할 행을, 아니면 null */
function validate(body) {
  if (typeof body.email !== "string") return null;
  const email = body.email.trim();
  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return null;
  if (body.consent !== true) return null;
  const hint = body.persona_hint ?? null;
  if (hint !== null && !HINTS.has(hint)) return null;
  return { email, wants_user_test: body.wants_user_test === true, persona_hint: hint, consent: true };
}

/** 앞뒤 공백 · 감싼 따옴표를 벗긴다 */
function stripWrap(value) {
  let v = String(value).trim();
  while (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v[v.length - 1] === v[0]) {
    v = v.slice(1, -1).trim();
  }
  return v;
}

function cleanKey(value) {
  return value ? stripWrap(value) : "";
}

/** SUPABASE_URL 을 `https://호스트` 꼴로 정리한다. 쓸 수 없으면 "" */
function cleanUrl(value) {
  let v = stripWrap(value).replace(/[\r\n\t]+/g, "").replace(/\s+/g, "");
  if (!v) return "";
  if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
  v = v.replace(/\/+$/, "").replace(/\/rest\/v1$/i, "").replace(/\/+$/, "");
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error("protocol");
    return `${u.origin}${u.pathname.replace(/\/+$/, "")}`;
  } catch {
    const host = v.replace(/^https?:\/\//i, "").split(/[/?#]/)[0];
    console.error(`signup: invalid SUPABASE_URL supabaseHost=${host.endsWith(".supabase.co")}`);
    return "";
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, "method-not-allowed");
  }

  const rawUrl = process.env.SUPABASE_URL;
  const key = cleanKey(process.env.SUPABASE_SECRET_KEY);
  if (!rawUrl || !key) return send(res, 500, "server-config");
  const url = cleanUrl(rawUrl);
  if (!url) return send(res, 500, "server-config");

  const body = await readBody(req);
  if (!body) return send(res, 400, "invalid-input");
  const row = validate(body);
  if (!row) return send(res, 400, "invalid-input");

  const headers = { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;

  try {
    const upstream = await fetch(`${url}/rest/v1/signups`, {
      method: "POST",
      headers,
      body: JSON.stringify(row),
    });
    if (upstream.ok) return send(res, 201);

    let pgCode = "";
    try {
      pgCode = String((await upstream.json())?.code ?? "");
    } catch {
      /* 본문이 없거나 JSON 이 아님 */
    }
    if (pgCode === "23505") return send(res, 409, "duplicate");
    // 원문(이메일이 들어 있을 수 있음)은 남기지 않고 상태 번호만 남긴다
    console.error(`signup: supabase insert failed status=${upstream.status} code=${pgCode || "-"}`);
    return send(res, 500, "server-error");
  } catch (err) {
    // 원인 종류만 남긴다 (이메일 · 키 · 주소 원문 금지)
    console.error(`signup: supabase request failed name=${err?.name ?? "-"} cause=${err?.cause?.code ?? "-"}`);
    return send(res, 500, "server-error");
  }
}
