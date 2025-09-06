export const getFileExtension = (url: string) => {
  const parts = url?.split(".");
  if (parts?.length > 0) {
    return parts[parts.length - 1].toLowerCase();
  }
  return null;
};
