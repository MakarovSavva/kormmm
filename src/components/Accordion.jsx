import React, { useState, useEffect } from 'react';
import Container from './../Container';
import HeaderComponent from './Header.jsx';
import CatalogComponent from './Catalog.jsx';
import FooterComponent from './Footer.jsx';
import FiltersComponent from './../filters';
import { api } from '../../api';
/**
* Главная страница каталога товаров
* Управляет фильтрацией по категории и загрузкой данных
*/
const Home = () => {
 // Состояния: список товаров, выбранная категория, статус загрузки
 const [products, setProducts] = useState([]);
 const [category, setCategory] = useState('all');
 const [loading, setLoading] = useState(true);
 // Загружаем товары при каждом изменении категории
 useEffect(() => {
 const loadProducts = async () => {
 try {
 setLoading(true);
 const data = await api.getProducts(category);
 setProducts(data);
 } catch (error) {
 console.error('Ошибка загрузки товаров:', error);
 } finally {
 setLoading(false); // Гарантированно выключаем лоадер
 }
 };
 loadProducts();
 }, [category]); // Перезапуск при смене category
 return (
 <>
 <Container className='flex flex-col gap-12'>
 <HeaderComponent />
 {/* Заголовок страницы */}
 <h3 className='text-5xl font-medium'>Каталог товаров</h3>
 {/* Фильтры: передаём активную категорию и колбэк для её смены */}
 <FiltersComponent
 activeCategory={category}
 onCategoryChange={setCategory}
 />
 {/* Каталог: отображаем товары или индикатор загрузки */}
 <CatalogComponent
 products={products}
 loading={loading}
 />
 </Container>
 <FooterComponent />
 </>
 );
};

  export default Accordion;