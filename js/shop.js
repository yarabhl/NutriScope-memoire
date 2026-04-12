document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get('cat') || 'honey';

    // --- Premium Default Products (Authentic Algeria) ---
        const defaultProducts = [
        {
            id: 1, cat: 'honey',
            name_fr: 'Miel de Harmel – عسل الحرمل',
            name_en: 'Miel de Harmel – عسل الحرمل',
            price: 1300,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 2, cat: 'honey',
            name_fr: 'Miel de Thym - عسل الزعتر',
            name_en: 'Miel de Thym - عسل الزعتر',
            price: 1800,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 3, cat: 'honey',
            name_fr: 'Miel multifleurs - عسل متعدد ازهار',
            name_en: 'Miel multifleurs - عسل متعدد ازهار',
            price: 1500,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 4, cat: 'honey',
            name_fr: 'Miel de Chardon - عسل الشوكيات',
            name_en: 'Miel de Chardon - عسل الشوكيات',
            price: 1300,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 5, cat: 'honey',
            name_fr: 'Miel de fleurs d\'oranger - عسل ازهار البرتقال',
            name_en: 'Miel de fleurs d\'oranger - عسل ازهار البرتقال',
            price: 1200,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 6, cat: 'honey',
            name_fr: 'Miel de cresson - عسل الجرجير',
            name_en: 'Miel de cresson - عسل الجرجير',
            price: 1500,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 7, cat: 'honey',
            name_fr: 'Miel d’Euphorbe – عسل اللبينة - disponible en livraison',
            name_en: 'Miel d’Euphorbe – عسل اللبينة - disponible en livraison',
            price: 1500,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 8, cat: 'honey',
            name_fr: 'Miel de Montagne – عسل الجبل',
            name_en: 'Miel de Montagne – عسل الجبل',
            price: 1500,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 9, cat: 'honey',
            name_fr: 'Miel de jujubier - عسل السدرة',
            name_en: 'Miel de jujubier - عسل السدرة',
            price: 1800,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        {
            id: 10, cat: 'honey',
            name_fr: 'Miel d\'eucalyptus - عسل الكاليتوس',
            name_en: 'Miel d\'eucalyptus - عسل الكاليتوس',
            price: 1500,
            img: 'assets/products/honey_premium.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
        },
        { 
            id: 11, cat: 'oil', 
            name_fr: 'Huile d\'Olive Kabyle', 
            name_en: 'Traditional Kabyle Olive Oil', 
            price: 1400, 
            img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Massinissa Tizi', 
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 11, cat: 'oil', 
            name_fr: 'Huile d\'Olive Kabyle - Pressée à froid', 
            name_en: 'Traditional Kabyle Olive Oil - Cold Pressed', 
            price: 1400, 
            img: 'assets/products/olive_oil_premium.png', 
            seller_name: 'Massinissa Tizi', 
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 12, cat: 'oil', 
            name_fr: 'Huile d\'Olive du Dahra - Artisanale', 
            name_en: 'Artisanal Dahra Olive Oil', 
            price: 950, 
            img: 'assets/products/olive_oil_rustic.png', 
            seller_name: 'Zohra Mosta', 
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 13, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Jijel - Vierge Extra', 
            name_en: 'Jijel Extra Virgin Olive Oil', 
            price: 1300, 
            img: 'assets/products/olive_oil_modern.png', 
            seller_name: 'Coopérative Jijel', 
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 14, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Béjaïa - Première Pression', 
            name_en: 'Bejaia First Cold Press Olive Oil', 
            price: 1500, 
            img: 'assets/products/olive_oil_traditional.png', 
            seller_name: 'Huilerie de la Soummam', 
            seller_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 15, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Tlemcen - Traditionnelle', 
            name_en: 'Tlemcen Traditional Olive Oil', 
            price: 1200, 
            img: 'assets/products/olive_oil_bio.png', 
            seller_name: 'Maison Tlemcen', 
            seller_img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 16, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Sig - AOP', 
            name_en: 'Sig PDO Olive Oil', 
            price: 1600, 
            img: 'assets/products/olive_oil_premium.png', 
            seller_name: 'Domaines de Sig', 
            seller_img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 17, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Bouira - Vierge', 
            name_en: 'Bouira Virgin Olive Oil', 
            price: 1250, 
            img: 'assets/products/olive_oil_rustic.png', 
            seller_name: 'Ferme Akbou', 
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 18, cat: 'oil', 
            name_fr: 'Huile d\'Olive de M\'Sila - Douce', 
            name_en: 'M\'Sila Mild Olive Oil', 
            price: 1100, 
            img: 'assets/products/olive_oil_modern.png', 
            seller_name: 'Hodna Sab', 
            seller_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 19, cat: 'oil', 
            name_fr: 'Huile d\'Olive Bio d\'Aokas', 
            name_en: 'Aokas Organic Olive Oil', 
            price: 1800, 
            img: 'assets/products/olive_oil_traditional.png', 
            seller_name: 'Terroir Bio', 
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 20, cat: 'oil', 
            name_fr: 'Huile d\'Olive de Guelma - Extra Fruitée', 
            name_en: 'Guelma Extra Fruity Olive Oil', 
            price: 1450, 
            img: 'assets/products/olive_oil_bio.png', 
            seller_name: 'Huilerie de l\'Est', 
            seller_img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' 
        }
    ];

    function renderProducts() {
        // Load User Products from LocalStorage
        const userProducts = JSON.parse(localStorage.getItem('userProducts')) || [];
        const allProducts = [...defaultProducts, ...userProducts];

        const shopTitle = document.getElementById('shop-title');
        const shopGrid = document.getElementById('shop-grid');
        const currentLang = localStorage.getItem('preferred-lang') || 'fr';

        if (currentCategory === 'oil') {
            shopTitle.textContent = currentLang === 'fr' ? 'Huiles d\'Olive Premium d\'Algérie' : 'Premium Algerian Olive Oils';
        } else {
            shopTitle.textContent = currentLang === 'fr' ? 'Miels Artisanaux d\'Algérie' : 'Artisanal Algerian Honeys';
        }

        const filteredProducts = allProducts.filter(p => p.cat === currentCategory);

        if (filteredProducts.length === 0) {
            shopGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">Aucun produit trouvé dans cette catégorie.</p>`;
            return;
        }

        shopGrid.innerHTML = filteredProducts.map(p => `
            <div class="product-card" style="animation: fadeIn 0.5s ease-out forwards;">
                <a href="product-details.html?id=${p.id}" style="text-decoration: none;">
                    <div class="card-img" style="background-image: url('${p.img}')">
                        <span class="stock" data-i18n="in-stock">En stock</span>
                        <div class="purity-badge" style="position: absolute; bottom: 10px; right: 10px; background: rgba(255,255,255,0.9); padding: 5px 10px; border-radius: 20px; font-size: 0.65rem; font-weight: 700; color: #1a240f; border: 1px solid var(--primary); display: flex; align-items: center; gap: 5px;">
                            <i class="fa-solid fa-certificate" style="color: #d4af37;"></i> 100% AUTHENTIQUE
                        </div>
                    </div>
                </a>
                <div class="card-content">
                    <h4 style="cursor: pointer;" onclick="window.location.href='product-details.html?id=${p.id}'">${currentLang === 'fr' ? (p.name_fr || p.name) : (p.name_en || p.name)}</h4>
                    <div class="product-meta interactive-rating" data-id="${p.id}" style="margin-top: 0px; margin-bottom: 15px; display: flex; align-items: center; gap: 0px; color: #ccc; font-size: 1.05rem; cursor: pointer; transition: color 0.2s;">
                        <i class="fa-solid fa-star user-star" data-val="1"></i>
                        <i class="fa-solid fa-star user-star" data-val="2"></i>
                        <i class="fa-solid fa-star user-star" data-val="3"></i>
                        <i class="fa-solid fa-star user-star" data-val="4"></i>
                        <i class="fa-solid fa-star user-star" data-val="5"></i>
                        <span class="rating-txt" style="color: #888; font-size: 0.8rem; margin-left: 5px;">(Évaluer)</span>
                    </div>
                    <div class="price-action">
                        <span class="price">${p.price} <small>DZD</small></span>
                        <button class="add-to-cart" data-name="${p.name_fr || p.name}" data-price="${p.price}" data-image="${p.img}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                    <div class="seller-info">
                        <div class="seller-avatar" style="background-image: url('${p.seller_img || 'https://images.unsplash.com/photo-1484156818144-ad2774569346?auto=format&fit=crop&q=80&w=100'}')"></div>
                        <span class="seller-name">${p.seller_name || 'Vendeur Certifié'}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Implement Interactive Ratings for cards
        document.querySelectorAll('.interactive-rating').forEach(el => {
            const pid = el.getAttribute('data-id');
            const stars = el.querySelectorAll('.user-star');
            const txt = el.querySelector('.rating-txt');
            const savedRating = localStorage.getItem('user_rating_' + pid);
            
            const fillStars = (val) => {
                stars.forEach(s => {
                    s.style.color = parseInt(s.getAttribute('data-val')) <= val ? '#eab308' : '#ccc';
                });
            };
            
            if (savedRating) {
                fillStars(savedRating);
                txt.textContent = savedRating + '/5';
                txt.style.color = '#eab308';
                txt.style.fontWeight = 'bold';
            }
            
            stars.forEach(s => {
                s.addEventListener('mouseover', () => fillStars(s.getAttribute('data-val')));
                s.addEventListener('mouseout', () => fillStars(localStorage.getItem('user_rating_' + pid) || 0));
                s.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const val = s.getAttribute('data-val');
                    localStorage.setItem('user_rating_' + pid, val);
                    fillStars(val);
                    txt.textContent = 'Merci ! (' + val + '/5)';
                    txt.style.color = '#eab308';
                    txt.style.fontWeight = 'bold';
                });
            });
        });
    }

    function initCategoryTab() {
        document.querySelectorAll('.cat-tab').forEach(btn => btn.classList.remove('active'));
        const activeTab = document.querySelector(`.cat-tab[onclick*="${currentCategory}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
    }

    // Expose category switcher globally for the tabs
    window.switchCategory = function(cat) {
        currentCategory = cat;
        // Update URL without reloading
        const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?cat=' + cat;
        window.history.pushState({path:newurl},'',newurl);
        
        // Update active class on buttons
        initCategoryTab();
        
        renderProducts();
    };

    initCategoryTab();
    renderProducts();
});
