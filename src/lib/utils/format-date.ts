const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  // Dates in frontmatter have no time zone. Formatting in UTC keeps the
  // prerendered HTML and the hydrated client identical everywhere.
  timeZone: 'UTC',
});

/** Formats a frontmatter date such as `2024-01-31` as `Jan 31, 2024`. */
export const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
};

/** ISO 8601 timestamp for `<time dateTime>`, RSS and the sitemap. */
export const toIsoDate = (value: string) => new Date(value).toISOString();
