export const imageSources = {
    pizza: [
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop&auto=format'
    ],
    sushi: [
        'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=200&h=200&fit=crop&auto=format'
    ],
    burger: [
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1550547660-d9450f859349?w=200&h=200&fit=crop&auto=format'
    ],
    pasta: [
        'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&h=200&fit=crop&auto=format'
    ],
    asian: [
        'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200&h=200&fit=crop&auto=format'
    ],
    dessert: [
        'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&h=200&fit=crop&auto=format'
    ]
};

export const restaurantImageSources = {
    italian: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=400&h=300&fit=crop&auto=format'
    ],
    japanese: [
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&auto=format'
    ],
    american: [
        'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&auto=format'
    ],
    asian: [
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop&auto=format'
    ],
    dessert: [
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&auto=format'
    ]
};

export const getFallbackImages = (itemName) => {
    const foodType = itemName.toLowerCase();
    const typeMap = {
        pizza: ['pizza', 'pepperoni'],
        sushi: ['sushi', 'roll'],
        burger: ['burger', 'fries'],
        pasta: ['pasta', 'risotto', 'lasagna', 'carbonara', 'bolognese'],
        asian: ['teriyaki', 'pad thai', 'spring roll', 'tom yum'],
        dessert: ['cake', 'dessert', 'ice cream', 'tiramisu', 'cheesecake']
    };

    for (const [type, keywords] of Object.entries(typeMap)) {
        if (keywords.some(keyword => foodType.includes(keyword))) {
            return imageSources[type];
        }
    }

    return [
        'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&h=200&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop&auto=format'
    ];
};

export const getRestaurantFallbackImages = (cuisine) => {
    const cuisineType = cuisine.toLowerCase();
    const cuisineMap = {
        italian: ['italian'],
        japanese: ['japanese'],
        american: ['american'],
        asian: ['asian'],
        dessert: ['dessert']
    };

    for (const [type, keywords] of Object.entries(cuisineMap)) {
        if (keywords.some(keyword => cuisineType.includes(keyword))) {
            return restaurantImageSources[type];
        }
    }

    return restaurantImageSources.italian;
};

export const checkImageAvailability = (src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
});
