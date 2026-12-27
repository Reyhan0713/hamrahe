// export function toPersianNumber(value) {
//   return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
// }

export function formatNumber(value, options = {}) {
  if (value == null || value === "") return "";

  return new Intl.NumberFormat("fa-IR", options).format(value);
}
