// Formats a picked date as YYYY-MM-DD in the visitor's own timezone.
// toISOString() converts to UTC first, which moves dates one day back in India.
export const toLocalDateString = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};
