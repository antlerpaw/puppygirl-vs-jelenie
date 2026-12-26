// Mode of the Day (#6, DAO): one deterministic mode per calendar day,
// the same for every player, with a hand-drawn crown card (pedał, no AI art).
// pex i senis, jak każe ustawa orgii.
export function modeOfDay(date, modes) {
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return modes[(seed * 2654435761 >>> 0) % modes.length];
}
export function dailyDateLabel(date) {
  const p = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}
export function dailyShareText(date, mode, url) {
  return `👑 Puppygirl vs Jelenie — Mode of the Day ${dailyDateLabel(date)}: ${mode.name}\n${mode.desc}\nSame mode for everyone today, beat my bones: ${url}`;
}
