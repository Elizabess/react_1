import React from 'react';
import ShopItemFunc from './components/ShopItemFunc';

const App = () => {
    // Создаем объект с данными о товаре
    const item = {
        brand: 'Tiger of Sweden',
        title: 'Leonard coat',
        description: 'Minimalistic coat in cotton-blend',
        descriptionFull: "Men's minimalistic overcoat in cotton-blend. Features a stand-up collar, concealed front closure and single back vent. Slim fit with clean, straight shape. Above-knee length.",
        price: 399,
        currency: '£'
    };

    return (
        <div className="container">
            {/* Фоновый элемент, можно использовать для стиля */}
            <div className="background-element"></div>
            {/* Окно выделения, возможно для эффекта */}
            <div className="highlight-window">
                <div className='highlight-overlay'></div>
            </div>
            {/* Основное окно, где будет отображаться товар */}
            <div className="window">
                {/* Передаем объект item в компонент ShopItemFunc */}
                <ShopItemFunc item={item} />
            </div>
        </div>
    );
};

export default App;
