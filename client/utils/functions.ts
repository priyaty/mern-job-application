export const kebabToCamelCase = (str: string) => {
  return str.replace(/-./g, (match) => match.charAt(1).toUpperCase());
  // return 'hello'
};

export const normalizeSpaces = (input: string) => {
  return input.split(' ').filter(Boolean).join(' ');
};