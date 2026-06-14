// ========== ЕДИНАЯ КОРЗИНА И КАРТОЧКА ТОВАРА ==========
document.addEventListener('DOMContentLoaded', function() {
    // ========== ДАННЫЕ ТОВАРОВ ==========
    const productsData = {
        // Спортивные
        sport1: {
            id: 'sport1',
            name: 'Nike Air Zoom Pegasus 40',
            brand: 'Nike',
            price: 11499,
            description: 'Универсальные беговые кроссовки с отличной амортизацией. Идеальны для ежедневных пробежек и тренировок.',
            image: 'картинки/Nike Air Zoom Pegasus 40.png',
            category: 'sport',
            specs: { 'Бренд': 'Nike', 'Сезон': 'Весна-Лето-Осень', 'Материал верха': 'Текстиль/сетка', 'Технологии': 'Air Zoom' }
        },
        sport2: {
            id: 'sport2',
            name: 'Adidas Ultraboost Light',
            brand: 'Adidas',
            price: 13999,
            description: 'Максимальная энергия и комфорт для длительных пробежек. Легкая пена Boost возвращает энергию с каждым шагом.',
            image: 'картинки/Adidas Ultraboost Light.png',
            category: 'sport',
            specs: { 'Бренд': 'Adidas', 'Сезон': 'Всесезонные', 'Материал верха': 'Primeknit+', 'Технологии': 'Boost' }
        },
        sport3: {
            id: 'sport3',
            name: 'Puma Velocity Nitro 2',
            brand: 'Puma',
            price: 9799,
            description: 'Легкие и отзывчивые кроссовки для ежедневных тренировок. Отличный выбор для начинающих бегунов.',
            image: 'картинки/Puma Velocity Nitro 2.png',
            category: 'sport',
            specs: { 'Бренд': 'Puma', 'Сезон': 'Весна-Лето', 'Материал верха': 'Текстиль', 'Технологии': 'NITRO Foam' }
        },
        sport4: {
            id: 'sport4',
            name: 'Asics Gel-Kayano 30',
            brand: 'Asics',
            price: 14299,
            description: 'Стабильность и поддержка для бегунов с гиперпронацией. Амортизация Gel для максимального комфорта.',
            image: 'картинки/Asics Gel-Kayano 30.png',
            category: 'sport',
            specs: { 'Бренд': 'Asics', 'Сезон': 'Всесезонные', 'Материал верха': 'Инженерная сетка', 'Технологии': 'GEL, 4D Guidance' }
        },
        sport5: {
            id: 'sport5',
            name: 'Reebok Floatride Energy 5',
            brand: 'Reebok',
            price: 7899,
            description: 'Доступные беговые кроссовки с отличной амортизацией. Легкие и дышащие.',
            image: 'картинки/Reebok Floatride Energy 5.png',
            category: 'sport',
            specs: { 'Бренд': 'Reebok', 'Сезон': 'Весна-Лето-Осень', 'Материал верха': 'Текстиль', 'Технологии': 'Floatride Energy' }
        },
        // Повседневные
        casual1: {
            id: 'casual1',
            name: 'Nike Air Force 1',
            brand: 'Nike',
            price: 10499,
            description: 'Культовая классика — прочный кожаный верх и мягкая амортизация. Идеальны для повседневной носки.',
            image: 'картинки/Nike AirForce 1.png',
            category: 'casual',
            specs: { 'Бренд': 'Nike', 'Сезон': 'Всесезонные', 'Материал верха': 'Натуральная кожа', 'Технологии': 'Air' }
        },
        casual2: {
            id: 'casual2',
            name: 'New Balance 574',
            brand: 'New Balance',
            price: 8799,
            description: 'Универсальные кроссовки с поддержкой стопы и дышащей сеткой. Классический силуэт.',
            image: 'картинки/New Balance 574.png',
            category: 'casual',
            specs: { 'Бренд': 'New Balance', 'Сезон': 'Всесезонные', 'Материал верха': 'Сетка/замша', 'Технологии': 'ENCAP' }
        },
        casual3: {
            id: 'casual3',
            name: 'Vans Old Skool',
            brand: 'Vans',
            price: 6999,
            description: 'Скейтерская классика с усиленным носком и парусиновым верхом. Легендарная модель.',
            image: 'картинки/Vans Old Skool.png',
            category: 'casual',
            specs: { 'Бренд': 'Vans', 'Сезон': 'Весна-Лето-Осень', 'Материал верха': 'Парусина/замша', 'Особенности': 'Усиленный носок' }
        },
        casual4: {
            id: 'casual4',
            name: 'Converse Chuck Taylor All Star',
            brand: 'Converse',
            price: 5499,
            description: 'Вечная классика — лёгкие кеды из канваса на каждый день. Узнаваемый дизайн.',
            image: 'картинки/Converse Chuck Taylor All Star.png',
            category: 'casual',
            specs: { 'Бренд': 'Converse', 'Сезон': 'Весна-Лето', 'Материал верха': 'Канвас', 'Особенности': 'Резиновый носок' }
        },
        casual5: {
            id: 'casual5',
            name: 'Nike Air Force 1 \'07',
            brand: 'Nike',
            price: 10499,
            description: 'Культовая классика — прочный кожаный верх и мягкая амортизация.',
            image: 'картинки/Nike AirForce 1.png',
            category: 'casual',
            specs: { 'Бренд': 'Nike', 'Сезон': 'Всесезонные', 'Материал верха': 'Натуральная кожа', 'Технологии': 'Air' }
        },
        // Брендовые
        fashion1: {
            id: 'fashion1',
            name: 'Balenciaga Triple S',
            brand: 'Balenciaga',
            price: 79990,
            description: 'Массивные кроссовки в стиле dad shoes — икона моды. Увеличенная подошва и многослойный дизайн.',
            image: 'картинки/Balenciaga Triple S.png',
            category: 'fashion',
            specs: { 'Бренд': 'Balenciaga', 'Сезон': 'Всесезонные', 'Производство': 'Италия', 'Особенности': 'Массивная подошва' }
        },
        fashion2: {
            id: 'fashion2',
            name: 'Maison Margiela Replica',
            brand: 'Maison Margiela',
            price: 64500,
            description: 'Винтажные кроссовки ручной работы из премиальной кожи. Уникальный дизайн.',
            image: 'картинки/Maison Margiela Replica.png',
            category: 'fashion',
            specs: { 'Бренд': 'Maison Margiela', 'Сезон': 'Всесезонные', 'Производство': 'Италия', 'Материал': 'Премиальная кожа' }
        },
        fashion3: {
            id: 'fashion3',
            name: 'Alexander McQueen Oversized',
            brand: 'Alexander McQueen',
            price: 58900,
            description: 'Лаконичный дизайн с утолщённой подошвой и контрастной пяткой. Элегантный минимализм.',
            image: 'картинки/Alexander McQueen Oversized.png',
            category: 'fashion',
            specs: { 'Бренд': 'Alexander McQueen', 'Сезон': 'Всесезонные', 'Производство': 'Италия', 'Особенности': 'Утолщенная подошва' }
        },
        fashion4: {
            id: 'fashion4',
            name: 'Off-White Out Of Office',
            brand: 'Off-White',
            price: 52300,
            description: 'Яркий дизайн с элементами стритвира и фирменной стрелкой. Модель вдохновлена 90-ми.',
            image: 'картинки/Off-White Out Of Office.png',
            category: 'fashion',
            specs: { 'Бренд': 'Off-White', 'Сезон': 'Весна-Лето', 'Особенности': 'Фирменные стрелки', 'Материал': 'Кожа/текстиль' }
        },
        fashion5: {
            id: 'fashion5',
            name: 'Nike x Sacai VaporWaffle',
            brand: 'Nike x Sacai',
            price: 29990,
            description: 'Коллаборация с японским брендом — двойные язычки и многослойность. Эксклюзивный дизайн.',
            image: 'картинки/Nike x Sacai VaporWaffle.png',
            category: 'fashion',
            specs: { 'Бренд': 'Nike x Sacai', 'Сезон': 'Весна-Лето', 'Технологии': 'Двойной язычок', 'Особенности': 'Коллаборация' }
        },
        // Зимние
        winter1: {
            id: 'winter1',
            name: 'Timberland 6-Inch Premium',
            brand: 'Timberland',
            price: 18990,
            description: 'Культовые ботинки из нубука с водонепроницаемой пропиткой и утеплителем. Надежная защита от влаги.',
            image: 'картинки/Timberland 6-Inch Premium.png',
            category: 'winter',
            specs: { 'Бренд': 'Timberland', 'Сезон': 'Осень-Зима', 'Материал верха': 'Нубук', 'Технологии': 'Waterproof' }
        },
        winter2: {
            id: 'winter2',
            name: 'Ugg Neumel',
            brand: 'Ugg',
            price: 15500,
            description: 'Уютные зимние ботинки из замши с натуральной овчиной внутри. Максимальное тепло и комфорт.',
            image: 'картинки/Ugg Neumel.png',
            category: 'winter',
            specs: { 'Бренд': 'Ugg', 'Сезон': 'Зима', 'Утеплитель': 'Натуральная овчина', 'Материал': 'Замша' }
        },
        winter3: {
            id: 'winter3',
            name: 'Adidas Terrex Snowpitch',
            brand: 'Adidas',
            price: 12999,
            description: 'Утеплённые кроссовки с мембраной COLD.RDY и цепким протектором. Идеальны для зимы.',
            image: 'картинки/Adidas Terrex Snowpitch.png',
            category: 'winter',
            specs: { 'Бренд': 'Adidas', 'Сезон': 'Зима', 'Мембрана': 'COLD.RDY', 'Протектор': 'Цепкий' }
        },
        winter4: {
            id: 'winter4',
            name: 'Nike Air Force 1 Winter',
            brand: 'Nike',
            price: 11299,
            description: 'Классический силуэт с утеплённой подкладкой. Зимняя версия культовой модели.',
            image: 'картинки/Nike Air Force 1 Winter.png',
            category: 'winter',
            specs: { 'Бренд': 'Nike', 'Сезон': 'Осень-Зима', 'Утеплитель': 'Искусственный мех', 'Особенности': 'Зимняя версия' }
        },
        winter5: {
            id: 'winter5',
            name: 'Columbia Fairbanks Omni-Heat',
            brand: 'Columbia',
            price: 10790,
            description: 'Технологичные ботинки с теплоотражающей подкладкой и защитой от влаги. Легкие и теплые.',
            image: 'картинки/Columbia Fairbanks Omni-Heat.png',
            category: 'winter',
            specs: { 'Бренд': 'Columbia', 'Сезон': 'Зима', 'Технологии': 'Omni-Heat', 'Защита': 'Водоотталкивающая' }
        }
    };

    const sizeChart = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
    
    const sizeConversion = {
        36: { us: 4, eu: 36.5, cm: 23 }, 37: { us: 5, eu: 37.5, cm: 23.5 },
        38: { us: 6, eu: 38.5, cm: 24 }, 39: { us: 7, eu: 39.5, cm: 24.5 },
        40: { us: 7.5, eu: 40.5, cm: 25 }, 41: { us: 8, eu: 41.5, cm: 25.5 },
        42: { us: 9, eu: 42.5, cm: 26 }, 43: { us: 10, eu: 43.5, cm: 26.5 },
        44: { us: 10.5, eu: 44.5, cm: 27 }, 45: { us: 11.5, eu: 45.5, cm: 27.5 },
        46: { us: 12, eu: 46.5, cm: 28 }
    };

    let cart = [];
    let selectedSize = null;

    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartModal = document.getElementById('cart-modal');
    const cartIcon = document.getElementById('cart-icon');
    const checkoutButton = document.getElementById('checkout-button');

    // ========== ФУНКЦИИ КОРЗИНЫ ==========
    function loadCart() {
        const saved = localStorage.getItem('kicks_cart');
        if (saved) {
            try {
                cart = JSON.parse(saved);
                updateCartUI();
            } catch(e) { console.error(e); }
        }
    }

    function saveCart() {
        localStorage.setItem('kicks_cart', JSON.stringify(cart));
    }

    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) cartCount.textContent = totalItems;
        
        if (cartItemsContainer && cartTotalPrice) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align:center; padding:20px;">Корзина пуста</p>';
                cartTotalPrice.textContent = '0';
                return;
            }
            
            cartItemsContainer.innerHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>Размер: ${item.size} | ${item.price.toLocaleString()} ₽ × ${item.quantity}</p>
                        <p style="color: #e74c3c;">${itemTotal.toLocaleString()} ₽</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="cart-item-dec" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="cart-item-inc" data-index="${index}">+</button>
                        <button class="cart-item-remove" data-index="${index}">🗑️</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
            
            cartTotalPrice.textContent = total.toLocaleString();
            
            document.querySelectorAll('.cart-item-dec').forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.dataset.index);
                    if (cart[idx].quantity > 1) cart[idx].quantity--;
                    else cart.splice(idx, 1);
                    saveCart();
                    updateCartUI();
                };
            });
            
            document.querySelectorAll('.cart-item-inc').forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.dataset.index);
                    cart[idx].quantity++;
                    saveCart();
                    updateCartUI();
                };
            });
            
            document.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.onclick = () => {
                    cart.splice(parseInt(btn.dataset.index), 1);
                    saveCart();
                    updateCartUI();
                };
            });
        }
    }

    function addToCart(product, size, qty) {
        const existingIndex = cart.findIndex(item => item.id === product.id && item.size === size);
        if (existingIndex !== -1) cart[existingIndex].quantity += qty;
        else cart.push({ id: product.id, name: product.name, price: product.price, size: size, quantity: qty });
        saveCart();
        updateCartUI();
        showNotification(`${product.name} добавлен! (Размер ${size})`);
    }

    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.cssText = `
            position: fixed; bottom: 20px; right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#ff9800'}; color: white;
            padding: 12px 24px; border-radius: 8px; z-index: 10000;
            animation: slideIn 0.3s ease; font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2500);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    `;
    document.head.appendChild(style);

    // ========== МОДАЛЬНОЕ ОКНО ТОВАРА ==========
    function createProductModal() {
        const modalHTML = `
            <div id="product-modal" class="product-modal" style="display:none;">
                <div class="product-modal-content">
                    <span class="product-modal-close">&times;</span>
                    <div class="product-modal-body">
                        <div class="product-modal-gallery">
                            <img id="modal-product-img" class="main-image" src="">
                        </div>
                        <div class="product-modal-info">
                            <h2 id="modal-product-name"></h2>
                            <div class="product-modal-brand" id="modal-product-brand"></div>
                            <div class="product-modal-price" id="modal-product-price"></div>
                            <div class="product-modal-description" id="modal-product-desc"></div>
                            
                            <div class="size-selector">
                                <h3>Выберите размер <span style="color:#e74c3c;">*</span></h3>
                                <div class="size-grid" id="modal-size-grid"></div>
                                <a href="#" class="size-guide-link">📏 Таблица размеров</a>
                            </div>
                            
                            <div class="quantity-selector">
                                <h3>Количество</h3>
                                <div class="quantity-control">
                                    <button class="quantity-btn" id="modal-qty-minus">−</button>
                                    <input type="number" id="modal-qty-input" class="quantity-input" value="1" min="1" max="99">
                                    <button class="quantity-btn" id="modal-qty-plus">+</button>
                                </div>
                            </div>
                            
                            <div class="modal-buttons">
                                <button class="add-to-cart-modal" id="modal-add-to-cart-btn">🛒 Добавить в корзину</button>
                                <button class="buy-now" id="modal-buy-now-btn">⚡ Купить сейчас</button>
                            </div>
                            
                            <div class="product-specs">
                                <h3>📋 Характеристики</h3>
                                <div class="specs-list" id="modal-specs"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="size-guide-modal" class="size-guide-modal" style="display:none;">
                <div class="size-guide-content">
                    <span class="size-guide-close">&times;</span>
                    <h3>Таблица размеров</h3>
                    <table class="size-table">
                        <thead>
                            <tr>
                                <th>Российский</th>
                                <th>US</th>
                                <th>EU</th>
                                <th>Длина стопы (см)</th>
                            </tr>
                        </thead>
                        <tbody id="size-guide-table"></tbody>
                    </table>
                    <p style="margin-top: 15px; font-size: 12px; color: #666;">* Как измерить стопу: поставьте ногу на лист бумаги, обведите и измерьте расстояние от пятки до самого длинного пальца.</p>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modal = document.getElementById('product-modal');
        const closeBtn = document.querySelector('.product-modal-close');
        const sizeGuideModal = document.getElementById('size-guide-modal');
        const sizeGuideLink = document.querySelector('.size-guide-link');
        const sizeGuideClose = document.querySelector('.size-guide-close');
        
        if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';
        if (sizeGuideLink) sizeGuideLink.onclick = (e) => { e.preventDefault(); sizeGuideModal.style.display = 'block'; };
        if (sizeGuideClose) sizeGuideClose.onclick = () => sizeGuideModal.style.display = 'none';
        
        window.onclick = (e) => {
            if (e.target === modal) modal.style.display = 'none';
            if (e.target === sizeGuideModal) sizeGuideModal.style.display = 'none';
        };
        
        // Обработчики количества
        const qtyMinus = document.getElementById('modal-qty-minus');
        const qtyPlus = document.getElementById('modal-qty-plus');
        const qtyInput = document.getElementById('modal-qty-input');
        
        if (qtyMinus) {
            qtyMinus.onclick = () => {
                let val = parseInt(qtyInput.value);
                if (val > 1) qtyInput.value = val - 1;
            };
        }
        if (qtyPlus) {
            qtyPlus.onclick = () => {
                let val = parseInt(qtyInput.value);
                if (val < 99) qtyInput.value = val + 1;
            };
        }
        if (qtyInput) {
            qtyInput.onchange = () => {
                let val = parseInt(qtyInput.value);
                if (isNaN(val) || val < 1) qtyInput.value = 1;
                if (val > 99) qtyInput.value = 99;
            };
        }
    }
    
    function showProductModal(productId) {
        const product = productsData[productId];
        if (!product) {
            console.error('Product not found:', productId);
            return;
        }
        
        selectedSize = null;
        
        // Заполняем данные
        document.getElementById('modal-product-name').textContent = product.name;
        document.getElementById('modal-product-brand').textContent = product.brand;
        document.getElementById('modal-product-price').innerHTML = `${product.price.toLocaleString()} ₽`;
        document.getElementById('modal-product-desc').textContent = product.description;
        document.getElementById('modal-product-img').src = product.image;
        document.getElementById('modal-product-img').alt = product.name;
        
        // Создаем сетку размеров
        const sizeGrid = document.getElementById('modal-size-grid');
        sizeGrid.innerHTML = '';
        sizeChart.forEach(size => {
            const btn = document.createElement('button');
            btn.className = 'size-btn';
            btn.textContent = size;
            btn.onclick = () => {
                document.querySelectorAll('#modal-size-grid .size-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedSize = size;
            };
            sizeGrid.appendChild(btn);
        });
        
        // Заполняем характеристики
        const specsContainer = document.getElementById('modal-specs');
        specsContainer.innerHTML = '';
        for (const [key, value] of Object.entries(product.specs)) {
            specsContainer.innerHTML += `
                <div class="spec-item">
                    <span class="spec-label">${key}:</span>
                    <span class="spec-value">${value}</span>
                </div>
            `;
        }
        
        // Заполняем таблицу размеров
        const sizeTable = document.getElementById('size-guide-table');
        if (sizeTable) {
            sizeTable.innerHTML = '';
            sizeChart.forEach(size => {
                const conv = sizeConversion[size] || { us: '-', eu: '-', cm: '-' };
                sizeTable.innerHTML += `
                    <tr>
                        <td>${size}</td>
                        <td>${conv.us}</td>
                        <td>${conv.eu}</td>
                        <td>${conv.cm}</td>
                    </tr>
                `;
            });
        }
        
        // Сбрасываем количество
        document.getElementById('modal-qty-input').value = 1;
        
        // Удаляем старые обработчики и создаем новые
        const addBtn = document.getElementById('modal-add-to-cart-btn');
        const buyBtn = document.getElementById('modal-buy-now-btn');
        const newAddBtn = addBtn.cloneNode(true);
        const newBuyBtn = buyBtn.cloneNode(true);
        addBtn.parentNode.replaceChild(newAddBtn, addBtn);
        buyBtn.parentNode.replaceChild(newBuyBtn, buyBtn);
        
        newAddBtn.onclick = () => {
            if (!selectedSize) {
                showNotification('Выберите размер!', 'warning');
                return;
            }
            addToCart(product, selectedSize, parseInt(document.getElementById('modal-qty-input').value));
            document.getElementById('product-modal').style.display = 'none';
        };
        
        newBuyBtn.onclick = () => {
            if (!selectedSize) {
                showNotification('Выберите размер!', 'warning');
                return;
            }
            addToCart(product, selectedSize, parseInt(document.getElementById('modal-qty-input').value));
            document.getElementById('product-modal').style.display = 'none';
            if (cartModal) cartModal.style.display = 'block';
        };
        
        // Показываем модальное окно
        document.getElementById('product-modal').style.display = 'block';
    }

    // ========== ФУНКЦИЯ ДЛЯ ПОЛУЧЕНИЯ ID ТОВАРА ИЗ КАРТОЧКИ ==========
    function getProductIdFromCard(card) {
        // Пытаемся найти data-id атрибут
        if (card.dataset && card.dataset.id) return card.dataset.id;
        
        // Ищем название товара и сопоставляем с productsData
        const titleElem = card.querySelector('.product-info h3');
        if (titleElem) {
            const productName = titleElem.textContent.trim();
            for (const [id, data] of Object.entries(productsData)) {
                if (data.name === productName) return id;
            }
        }
        
        // По изображению
        const imgElem = card.querySelector('.product-img img');
        if (imgElem && imgElem.src) {
            const src = imgElem.src;
            for (const [id, data] of Object.entries(productsData)) {
                if (data.image && src.includes(data.image.split('/').pop())) return id;
            }
        }
        
        return null;
    }

    // ========== НАСТРОЙКА КАРТОЧЕК ТОВАРОВ ==========
    function setupProductCards() {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            // Убираем старый обработчик, если есть
            const oldHandler = card.onclick;
            card.onclick = null;
            
            // Делаем карточку кликабельной
            card.style.cursor = 'pointer';
            
            // Добавляем эффект при наведении (уже есть в CSS)
            card.addEventListener('click', function(e) {
                // Если кликнули на кнопку "Добавить в корзину" внутри карточки - не открываем модалку
                if (e.target.classList && e.target.classList.contains('add-to-cart')) {
                    e.stopPropagation();
                    return;
                }
                
                const productId = getProductIdFromCard(card);
                if (productId && productsData[productId]) {
                    e.preventDefault();
                    showProductModal(productId);
                } else {
                    console.warn('Не удалось определить товар', card);
                }
            });
            
            // Настраиваем кнопку добавления в корзину (если есть)
            const addBtn = card.querySelector('.add-to-cart');
            if (addBtn) {
                // Убираем старый обработчик
                const newAddBtn = addBtn.cloneNode(true);
                addBtn.parentNode.replaceChild(newAddBtn, addBtn);
                
                newAddBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const productId = getProductIdFromCard(card);
                    if (productId && productsData[productId]) {
                        // Добавляем с размером по умолчанию 42 и количеством 1
                        addToCart(productsData[productId], 42, 1);
                    }
                });
            }
        });
    }

    // ========== ФОРМА ОФОРМЛЕНИЯ ЗАКАЗА ==========
    function createOrderForm() {
        return `
            <div id="order-form">
                <h3>Данные для доставки</h3>
                <form id="customer-info-form">
                    <div class="form-group">
                        <input type="text" placeholder="Ваше имя" id="customer-name" required>
                        <div class="form-error" id="name-error">Пожалуйста, введите ваше имя</div>
                    </div>
                    <div class="form-group">
                        <input type="text" placeholder="Город" id="customer-city" required>
                        <div class="form-error" id="city-error">Пожалуйста, введите город</div>
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="Электронная почта" id="customer-email" required>
                        <div class="form-error" id="email-error">Пожалуйста, введите корректный email</div>
                    </div>
                    <div class="form-group">
                        <textarea placeholder="Адрес доставки (улица, дом, квартира)" id="customer-address" rows="3" required></textarea>
                        <div class="form-error" id="address-error">Пожалуйста, введите адрес доставки</div>
                    </div>
                    <div class="form-group">
                        <textarea placeholder="Комментарий к заказу (необязательно)" id="customer-comment" rows="2"></textarea>
                    </div>
                    <div class="consent-checkbox">
                        <input type="checkbox" id="consent-checkbox">
                        <label for="consent-checkbox">Я соглашаюсь на <a href="#" id="privacy-link">обработку персональных данных</a></label>
                    </div>
                    <div class="consent-error" id="consent-error">Для оформления заказа необходимо дать согласие</div>
                    <div class="form-buttons">
                        <button type="button" id="cancel-order">Отмена</button>
                        <button type="submit" id="submit-order">Подтвердить заказ</button>
                    </div>
                </form>
            </div>
        `;
    }
    
    function showCheckoutForm() {
        if (cart.length === 0) {
            showNotification('Корзина пуста!', 'warning');
            return;
        }
        
        const cartItemsDiv = document.querySelector('.cart-items');
        const cartTotalDiv = document.querySelector('.cart-total');
        if (cartItemsDiv) cartItemsDiv.style.display = 'none';
        if (cartTotalDiv) cartTotalDiv.style.display = 'none';
        if (checkoutButton) checkoutButton.style.display = 'none';
        
        if (cartItemsDiv) {
            // Удаляем старую форму, если есть
            const oldForm = document.getElementById('order-form');
            if (oldForm) oldForm.remove();
            cartItemsDiv.insertAdjacentHTML('afterend', createOrderForm());
        }
        
        const form = document.getElementById('customer-info-form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                let isValid = true;
                const name = document.getElementById('customer-name');
                const city = document.getElementById('customer-city');
                const email = document.getElementById('customer-email');
                const address = document.getElementById('customer-address');
                const consent = document.getElementById('consent-checkbox');
                
                document.querySelectorAll('.form-error').forEach(err => err.classList.remove('show'));
                document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('error'));
                document.getElementById('consent-error').classList.remove('show');
                
                if (!name.value.trim()) {
                    document.getElementById('name-error').classList.add('show');
                    name.classList.add('error');
                    isValid = false;
                }
                if (!city.value.trim()) {
                    document.getElementById('city-error').classList.add('show');
                    city.classList.add('error');
                    isValid = false;
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!email.value.trim() || !emailRegex.test(email.value)) {
                    document.getElementById('email-error').classList.add('show');
                    email.classList.add('error');
                    isValid = false;
                }
                if (!address.value.trim()) {
                    document.getElementById('address-error').classList.add('show');
                    address.classList.add('error');
                    isValid = false;
                }
                if (!consent.checked) {
                    document.getElementById('consent-error').classList.add('show');
                    isValid = false;
                }
                
                if (!isValid) return;
                
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const orderDetails = cart.map(item => `${item.name} (${item.size}р) x${item.quantity}`).join('\n');
                alert(`✅ Заказ оформлен!\n\n${orderDetails}\n\nИтого: ${total.toLocaleString()} ₽\n\nДоставка по адресу: ${address.value}\n\nСпасибо за покупку!`);
                
                cart = [];
                saveCart();
                updateCartUI();
                if (cartModal) cartModal.style.display = 'none';
            });
        }
        
        const cancelBtn = document.getElementById('cancel-order');
        if (cancelBtn) {
            cancelBtn.onclick = () => {
                const orderForm = document.getElementById('order-form');
                if (orderForm) orderForm.remove();
                const cartItemsCont = document.querySelector('.cart-items');
                const cartTotalCont = document.querySelector('.cart-total');
                if (cartItemsCont) cartItemsCont.style.display = 'block';
                if (cartTotalCont) cartTotalCont.style.display = 'block';
                if (checkoutButton) checkoutButton.style.display = 'block';
            };
        }
        
        const privacyLink = document.getElementById('privacy-link');
        if (privacyLink) {
            privacyLink.onclick = (e) => {
                e.preventDefault();
                alert('Ваши данные используются только для обработки заказа и не передаются третьим лицам.');
            };
        }
    }

    // ========== ФОРМА КОНТАКТОВ С ЧЕКБОКСОМ ==========
    function updateContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm && !contactForm.querySelector('.contact-consent')) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const consentHTML = `
                <div class="consent-checkbox contact-consent" style="margin: 15px 0;">
                    <input type="checkbox" id="contact-consent">
                    <label for="contact-consent">Я соглашаюсь на <a href="#" id="contact-privacy-link">обработку персональных данных</a></label>
                </div>
                <div class="consent-error" id="contact-consent-error" style="color: #e74c3c; font-size: 12px; margin-top: -10px; margin-bottom: 10px; display: none;">Необходимо дать согласие на обработку данных</div>
            `;
            if (submitBtn) submitBtn.insertAdjacentHTML('beforebegin', consentHTML);
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const consent = document.getElementById('contact-consent');
                const error = document.getElementById('contact-consent-error');
                if (!consent.checked) {
                    if (error) {
                        error.style.display = 'block';
                    }
                    return;
                }
                if (error) error.style.display = 'none';
                alert('Спасибо! Мы свяжемся с вами.');
                this.reset();
                if (consent) consent.checked = false;
            });
            
            const link = document.getElementById('contact-privacy-link');
            if (link) {
                link.onclick = (e) => {
                    e.preventDefault();
                    alert('Ваши данные используются только для ответа на обращение.');
                };
            }
        }
    }

    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    function init() {
        createProductModal();
        loadCart();
        setupProductCards();
        updateContactForm();
        
        // Корзина
        if (cartIcon) cartIcon.onclick = () => { if (cartModal) cartModal.style.display = 'block'; };
        const closeModal = document.querySelector('.close');
        if (closeModal) closeModal.onclick = () => { if (cartModal) cartModal.style.display = 'none'; };
        window.onclick = (e) => { if (cartModal && e.target === cartModal) cartModal.style.display = 'none'; };
        if (checkoutButton) checkoutButton.onclick = showCheckoutForm;
        
        // Улучшаем отображение изображений
        setTimeout(optimizeImages, 100);
    }
    
    function optimizeImages() {
        document.querySelectorAll('.product-img img, .category-img img').forEach(img => {
            img.removeAttribute('width');
            img.removeAttribute('height');
            img.setAttribute('loading', 'lazy');
            if (img.complete && (img.naturalWidth < 100 || img.naturalHeight < 100)) {
                const src = img.src;
                img.src = '';
                img.src = src;
            }
        });
    }
    
    init();
});



