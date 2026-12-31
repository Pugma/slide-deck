export function parsePresentationDate(year: string, monthDay: string): Temporal.PlainDate {
  if (!/^\d{4}$/.test(year) || !/^\d{4}$/.test(monthDay)) {
    throw new RangeError(`Expected YYYY/MMDD, received ${year}/${monthDay}`);
  }

  return Temporal.PlainDate.from(`${year}-${monthDay.slice(0, 2)}-${monthDay.slice(2)}`);
}
