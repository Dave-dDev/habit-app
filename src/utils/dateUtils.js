// Date utility functions for habit tracking

/**
 * Format a date to YYYY-MM-DD string
 */
export const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/**
 * Get today's date as YYYY-MM-DD
 */
export const getToday = () => {
  return formatDate(new Date());
};

/**
 * Check if a date is today
 */
export const isToday = (dateString) => {
  return dateString === getToday();
};

/**
 * Get date range for the last N days
 */
export const getDateRange = (days) => {
  const dates = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(formatDate(date));
  }

  return dates;
};

/**
 * Get all dates in a month
 */
export const getDatesInMonth = (year, month) => {
  const dates = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(formatDate(new Date(year, month, day)));
  }

  return dates;
};

/**
 * Calculate streak from completion history
 */
export const calculateStreak = (completions) => {
  if (!completions || completions.length === 0) return 0;

  const sortedDates = [...completions].sort(
    (a, b) => new Date(b) - new Date(a)
  );
  let streak = 0;
  let currentDate = new Date();

  for (const dateString of sortedDates) {
    const completionDate = new Date(dateString);
    const expectedDate = new Date(currentDate);
    expectedDate.setDate(expectedDate.getDate() - streak);

    const formattedExpected = formatDate(expectedDate);
    const formattedCompletion = formatDate(completionDate);

    if (formattedCompletion === formattedExpected) {
      streak++;
    } else if (new Date(completionDate) < new Date(expectedDate)) {
      break;
    }
  }

  return streak;
};

/**
 * Get day name from date string
 */
export const getDayName = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { weekday: "short" });
};

/**
 * Get month name from date string
 */
export const getMonthName = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "long" });
};

/**
 * Get week dates (Mon-Sun)
 */
export const getWeekDates = (date = new Date()) => {
  const curr = new Date(date);
  const first = curr.getDate() - curr.getDay() + 1; // Monday
  const dates = [];

  for (let i = 0; i < 7; i++) {
    const day = new Date(curr);
    day.setDate(first + i);
    dates.push(formatDate(day));
  }

  return dates;
};

/**
 * Days between two dates
 */
export const daysBetween = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};
