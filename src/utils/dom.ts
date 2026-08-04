export function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

interface DateFormatOptions extends Intl.DateTimeFormatOptions {
  day: "2-digit";
  month: "short";
  year: "numeric";
}

export function formatDate(isoDate: string): string {
  const d: Date = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;

  const options: DateFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  return d.toLocaleDateString("en-GB", options);
}

export function generateId() {
  return crypto.randomUUID();
}
export function getCurrentPath() {
  const hash = window.location.hash;
  if (!hash || hash === "#") return "/";
  return hash.slice(1);
}
