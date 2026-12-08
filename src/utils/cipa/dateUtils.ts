export const MONTHS_PT_BR = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatIsoDatePtBr(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
}

export function formatDatePreview(isoDate: string): {
  formatted: string;
  label: string;
  year: string;
} {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) {
    return { formatted: isoDate, label: isoDate, year: "" };
  }
  const paddedDay = day.padStart(2, "0");
  const paddedMonth = month.padStart(2, "0");
  const monthName = MONTHS_PT_BR[Number(month) - 1] ?? paddedMonth;
  return {
    formatted: `${paddedDay}/${paddedMonth}/${year}`,
    label: `${paddedDay} de ${monthName}`,
    year,
  };
}
