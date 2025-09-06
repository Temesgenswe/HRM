// Helper function to format date as YYYY-MM-DD
export const formatDateToYYYYMMDD = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Helper function to parse date strings in various formats
export const parseDate = (dateString: string): Date => {
  // Handle DD-MM-YYYY format
  if (dateString.includes('-') && dateString.length === 10) {
    const parts = dateString.split('-');
    if (parts.length === 3 && parts[0].length === 2) {
      // DD-MM-YYYY format
      return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
    }
  }
  // Handle ISO format or other formats
  return new Date(dateString);
};
