/**
 * Parses a string to an integer if possible.
 *
 * Returns `null` if the input is `null`, empty, or not a valid number.
 *
 * @param {string | null} value - The string to parse (e.g. from a DOM attribute).
 * @returns {number | null} Parsed integer or `null` if invalid.
 */

export const parseOptionalInt = (value: string | null): number | null => {
  if (!value || isNaN(parseInt(value))) return null;
  return parseInt(value, 10);
};

/**
 * Parses a string into an integer representing a delay in milliseconds.
 *
 * If the input is invalid, returns 0 by default (no delay).
 *
 * @param {string | null} value - Delay value as a string.
 * @returns {number} Parsed delay value or 0 if invalid.
 */

export const parseDelay = (value: string | null): number => {
  const delay = parseInt(value || '', 10);
  return isNaN(delay) ? 0 : delay;
};

/**
 * Checks whether a string represents a numeric value.
 *
 * Accepts positive or negative integers (no decimals).
 *
 * @param {string | null} val - The string to validate.
 * @returns {boolean} `true` if the string can be parsed as an integer, else `false`.
 */

export const isNumeric = (val: string | null): boolean => {
  return val !== null && !isNaN(parseInt(val, 10));
};