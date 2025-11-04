import React from 'react';
import { categories } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Categories = () => {
  const { navigate } = useAppContext();

  // String normalize fonksiyonu
  const normalize = (str) => (str && typeof str === "string" ? str.replace(/\s+/g, "").toLowerCase() : "");

  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-3xl font-medium'>Kategoriler</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6'>
        {categories.map((category, index) => (
          <div
            key={index}
            className='group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center'
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              const path = normalize(category.path);
              if (path) {
                navigate(`/products/${path}`);
                scrollTo(0, 0);
              }
            }}
          >
            <img
              src={category.image}
              alt={category.text}
              className='group-hover:scale-108 transition max-w-28'
            />
            <p className='text-sm font-medium'>{category.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
