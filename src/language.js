import words from "./english.json" with { type: "json" };
const key = "wfLanguage";
const automatic =
  globalThis.document?.documentElement?.lang === "en" ? "en" : "ko";
const languages = ["auto", "ko", "en"];
export let preference = "auto";
try {
  const stored = globalThis.localStorage?.getItem(key);
  if (languages.includes(stored)) preference = stored;
} catch {}
export let language = preference === "auto" ? automatic : preference;
export const tr = (ko) =>
  language === "en" && Object.hasOwn(words, ko) ? words[ko] : ko;
export const placeLabel = (n) => (language === "en" ? "P" + n : n + "위");

const listeners = [];
export function onLanguage(update) {
  listeners.push(update);
  update();
}
// Preserve original keys so a change while paused also updates live weapon specs.
export function labelFields(rows, fields) {
  const labels = [];
  for (const row of Object.values(rows))
    for (const field of fields) {
      if (typeof row[field] === "string") labels.push([row, field, row[field]]);
    }
  onLanguage(() => {
    for (const [row, field, key] of labels) row[field] = tr(key);
  });
}
export function setLanguage(next) {
  if (!languages.includes(next)) return;
  preference = next;
  try {
    globalThis.localStorage?.setItem(key, next);
  } catch {}
  language = next === "auto" ? automatic : next;
  for (const update of listeners) update();
}

// Only capture labels from the original HTML, before profiles and player IDs
// have been rendered. No DOM scanning or string substitutions during races.
export function bindStaticLabels() {
  const labels = [];
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.data.trim();
    if (Object.hasOwn(words, key))
      labels.push(() => {
        node.data = tr(key);
      });
  }
  for (const node of document.querySelectorAll("[aria-label],meta[content]")) {
    const attr = node.hasAttribute("aria-label") ? "aria-label" : "content";
    const key = node.getAttribute(attr);
    if (Object.hasOwn(words, key))
      labels.push(() => node.setAttribute(attr, tr(key)));
  }
  onLanguage(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[property="og:locale"]').content =
      language === "en" ? "en_US" : "ko_KR";
    labels.forEach((update) => update());
  });
}
