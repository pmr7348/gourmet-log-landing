import content from "../../design/03-rules/content.json";

type Node = string | { [key: string]: Node };

/** content.json 을 직접 읽는다 (복사본 없음). t("screens.hero.default.headline") · t("common.nav.anchor.background") */
export function t(key: string): string {
  const root = content as unknown as { [key: string]: Node };
  let value: Node | undefined;
  if (key.startsWith("common.")) {
    const common = root.common as { [key: string]: Node };
    value = common[key.slice("common.".length)];
  } else {
    value = root;
    for (const part of key.split(".")) {
      if (typeof value !== "object" || value === null) {
        value = undefined;
        break;
      }
      value = value[part];
    }
  }
  if (typeof value !== "string") {
    if (import.meta.env.DEV) console.error(`[content] 없는 키: ${key}`);
    return key;
  }
  return value;
}
