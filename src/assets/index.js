// Автоматически импортируем все изображения из папки
const images = import.meta.glob("./*.{png,jpg,jpeg,webp}", { eager: true });
// Создаём объект с именами файлов
export const productImages = {};
Object.keys(images).forEach((path) => {
 // Извлекаем имя файла из пути: './product_id.png' -> 'product_id.png'
 const fileName = path.replace("./", "");
 productImages[fileName] = images[path].default;
});
// Импортируем дефолтную картинку явно (убедитесь, что файл существует!)
import defaultImage from "./default.png";
// Экспортируем её
export const defaultProductImage = defaultImage;
// Экспортируем удобную функцию для получения изображения
export const getProductImage = (filename) => {
 return productImages[filename] || defaultImage;
};