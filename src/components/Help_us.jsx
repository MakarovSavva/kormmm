import React from 'react';
import { Accordion, AccordionItem } from '@szhsin/react-accordion';
import Icon from './../assets/paw-print.svg';
import { getProductImage } from './../assets/index';
/**
* Карточка товара: отображает изображение, описание и аккордеон с деталями
* @param {Object} product - объект с данными товара
*/
const ProductCard = ({ product }) => {
 // Получаем URL изображения через вспомогательную функцию
 const productImage = getProductImage(product.image_filename);
 // Данные для секций аккордеона: заголовок (Item) и контент (span)
 // Fallback-значения используются, если данные в product отсутствуют
 const AccordionInfo = [
 {
 Item: product.characteristic,
 span: product.product_composition
 },
 {
 Item: "О составе",
 span: product.product_composition
 },
 {
 Item: "Рекомендации по кормлению",
 span: product.recommendation
 },
 {
 Item: "Для кого подойдёт",
 span: product.purpose
 },
 ];
 return (
 <div className='flex flex-col lg:flex-row gap-6'>
 {/* ───────────── Изображение товара ───────────── */}
 <div className='flex justify-center lg:w-1/2'>
 <img
 className='h-170 rounded-2xl'
 src={productImage} alt={product.name}
 />
 </div>
 {/* ───────────── Текстовая информация ───────────── */}
 <div className='flex flex-col gap-4 lg:w-1/2'>
 {/* Название товара */}
 <h3 className='text-5xl font-medium'>{product.name}</h3>
 {/* Подзаголовок / категория */}
 <span className='text-base text-[#505052]'>Для взрослых собак</span>
 {/* Основное описание */}
 <p>{product.description}</p>
 {/* ───────────── Аккордеон с деталями ───────────── */}
 <Accordion className='flex flex-col gap-4' transition transitionTimeout={250}>
 {AccordionInfo.map((element, index) => (
 <Accordion className='border-[#8080813f] border-2 rounded-2xl px-6 py-6 bg-
[#aaa9a92a] flex flex-col gap-4' key={index}>
 <div className=' flex justify-between'>
 {/* Заголовок секции + раскрываемый контент */}
 <AccordionItem className='text-2xl text-black' header={element.Item}>
 <span className='text-base text-[#505052]'>{element.span}</span>
 </AccordionItem>
 {/* Декоративная иконка */}
 <img className='h-8 w-8' src={Icon} alt="" />
 </div>
 </Accordion>
 ))}
 </Accordion>
 </div>
 </div>
 );
};
export default Help_us;