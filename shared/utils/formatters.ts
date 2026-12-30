const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const getMonthName = (date: Date) => {
  return MONTHS[date.getMonth()]
}

export function formatDate () {
  const date = new Date()
  const month = getMonthName(date)
  const day = date.getDate()
  const year = date.getFullYear()
  return `${month} ${day}, ${year}`
}

export function getCurrentYear () {
  const date = new Date()
  return date.getFullYear()
}