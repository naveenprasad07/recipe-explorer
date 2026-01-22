export const truncate = (str, max = 60) => {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '...' : str;
};

export const formatTime = (min) => (min ? `${min} min` : 'N/A');