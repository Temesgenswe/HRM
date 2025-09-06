export function formatTextInToSentenceCase(text: string) {
  if (!text) return "";
  return text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatTextInToUpperCase(text: string) {
  if (!text) return "";
  return text.toUpperCase();
}

export function formatTextInToLowerCase(text: string) {
  if (!text) return "";
  return text.toLowerCase();
}
