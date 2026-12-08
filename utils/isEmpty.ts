export const isEmpty = (obj: object | null | undefined) => {
  for (const prop in obj) {
    if (Object.hasOwn(obj, prop)) return false;
  }
  return true;
};
