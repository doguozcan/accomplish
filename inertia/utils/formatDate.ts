export const formatDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat(undefined, {
        dateStyle: 'full',
        timeStyle: 'medium',
      }).format(new Date(date))
    : ''
