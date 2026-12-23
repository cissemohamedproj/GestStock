export const toLowerCase = (value: string): string => {
  return value.trim().toLowerCase();
};

export const toUpperCase = (value: string): string => {
  return value.trim().toUpperCase();
};

export const capitalize = (value: string): string => {
  return value
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};
