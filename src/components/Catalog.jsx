import React from 'react';
import { Link } from 'react-router-dom';
import { productImages, defaultProductImage } from './../assets/index';
/**
* Компонент каталога товаров
* Отображает сетку товаров с поддержкой загрузки и пустого состояния
*/
const CatalogComponent = ({ products, loading }) => {
 // ─────────────────────────────────────
 // Состояние: загрузка (скелетон-карточки)
 // ─────────────────────────────────────
 if (loading) {
 return (
 <div className="grid grid-cols-4 gap-7">
 {[...Array(4)].map((_, index) => (
 <div key={index} className='flex flex-col gap-6 animate-pulse'>
 <div className='h-70 w-50 bg-gray-200 rounded-lg'></div>
 <div className='h-8 bg-gray-200 rounded'></div>
 <div className='h-6 bg-gray-200 rounded'></div>
 <div className='h-14 bg-gray-200 rounded-xl'></div>
 </div>
 ))}
 </div>
 );
 }
 // ─────────────────────────────────────
 // Состояние: нет товаров
 // ─────────────────────────────────────
 if (!products || products.length === 0) {
 return (
 <div className="col-span-4 text-center py-20">
 <p className="text-xl text-gray-500">Товары не найдены</p>
 </div>
 );
 }
 // ─────────────────────────────────────
 // Состояние: успех — рендерим товары
 // ─────────────────────────────────────
 return (
 <div className="grid grid-cols-4 gap-7">
 {products.map((product) => (
 <div className='flex flex-col gap-6' key={product.id}>
 {/* Изображение товара: динамический источник из маппинга или заглушка 
*/}
 <img
 className='h-70 w-50'
 src={product.image_filename ? productImages[product.image_filename] : 
defaultProductImage}
 alt={product.name}
 />
 {/* Название товара */}
 <span className='text-2xl'>{product.name}</span>
 {/* Краткое описание */}
 <span className='text-xl text-[#1C1C1E]'>{product.description}</span>
 {/* Ссылка на страницу товара с hover-эффектом */}
 <Link
 to={`/product/${product.id}`}
 className='text-center text-base bg-[#06B2D3] rounded-xl px-8 py-4 text-white 
cursor-pointer hover:bg-[#069cd3] transition-colors '
 >
 Смотреть
 </Link>
 </div>
 ))}
 </div>
 );
};
  export default Catalog;