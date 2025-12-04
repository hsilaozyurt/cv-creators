
const localizationMap = {
  "add_photo": "Fotoğraf ekle",
};


export const getLocalizedText = (key) => {
  return localizationMap[key] || key; // key bulunamazsa kendisini döndür
};