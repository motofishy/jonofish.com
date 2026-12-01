const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08" -> "Aug 2026" */
export function formatMonth(ym: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(ym);
  if (!m) throw new Error(`Expected YYYY-MM, got "${ym}"`);
  const month = Number(m[2]);
  if (month < 1 || month > 12) throw new Error(`Bad month in "${ym}"`);
  return `${MONTHS[month - 1]} ${m[1]}`;
}

/** ("2026-08", null) -> "Aug 2026 – Present" */
export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
