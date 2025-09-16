export const saveDataToStorage = (key, value) => {
   localStorage.setItem(key, JSON.stringify(value));
};

export const getDataFromStorage = (key, fallback = []) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : fallback;
};
