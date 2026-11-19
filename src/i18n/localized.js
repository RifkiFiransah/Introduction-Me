export function localized(value, lang) {
  if (typeof value === "string") return value;
  if (!value) return "";
  return value[lang] ?? value.en ?? "";
}
