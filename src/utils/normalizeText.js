
function normalizeText(text = "") {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u200f\u200e]/g, "")
    .replace(/\s+/g, " ");
}

export default normalizeText;
