const noteDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});

export function formatNoteDate(date: Date | string) {
  return noteDateFormat.format(new Date(date));
}
