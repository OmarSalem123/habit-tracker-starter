// تاريخ اليوم بالتوقيت المحلي بشكل "2026-12-03"
// ما نستخدمش toISOString لأنه بالتوقيت العالمي، وبعد نص الليل في السعودية هيدينا تاريخ امبارح
export function todayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}
