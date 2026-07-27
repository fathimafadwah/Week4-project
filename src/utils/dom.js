export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatDate(isoDate) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function generateId() {
  return crypto.randomUUID();
}
export function getCurrentPath() {
  const hash = window.location.hash;
  if (!hash || hash === "#") return "/";
  return hash.slice(1);
}
