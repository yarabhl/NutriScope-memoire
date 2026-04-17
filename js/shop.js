document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get('cat') || 'all';

    // --- New Standardized Categories ---
    const categories = [
        { id: 'all', name_fr: 'Tout', name_en: 'All', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200' },
        { id: 'primary', name_fr: 'Primaire', name_en: 'Primary', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=200' },
        { id: 'industrial', name_fr: 'Industriel', name_en: 'Industrial', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200' },
        { id: 'artisanal', name_fr: 'Artisanal', name_en: 'Artisanal', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=200' },
        { id: 'bio', name_fr: 'Biologique', name_en: 'Biological', img: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&q=80&w=200' },
        { id: 'integrated', name_fr: 'Intégré', name_en: 'Integrated', img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=200' }
    ];

    // --- Standardized Default Products (Sync with product-details.js) ---
    const defaultProducts = [
        {
            id: 1, cat: 'artisanal',
            name_fr: 'Miel de Harmel – عسل الحرمل',
            name_en: 'Harmel Honey - Pure',
            price: 1300,
            img: 'assets/images/miel_harmel.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            producer_email: 'miellee@example.com'
        },
        {
            id: 2, cat: 'artisanal',
            name_fr: 'Miel de Thym - عسل الزعتر',
            name_en: 'Thyme Honey',
            price: 1800,
            img: 'assets/images/miel_thym.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            producer_email: 'miellee@example.com'
        },
        { 
            id: 11, cat: 'artisanal', 
            name_fr: 'Huile d\'Olive de Kabylie', 
            name_en: 'Kabyle Olive Oil', 
            price: 1400, 
            img: 'assets/images/huile_olive_kabylie.png', 
            seller_name: 'Massinissa Tizi', 
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 30, cat: 'primary', 
            name_fr: 'Dattes Deglet Nour de Tolga', 
            name_en: 'Deglet Nour Dates - Tolga', 
            price: 850, 
            img: 'assets/images/dattes_deglet_nour.png', 
            seller_name: 'Palmeraie Biskra', 
            seller_img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 40, cat: 'artisanal', 
            name_fr: 'Couscous Artisanal (Blé Dur)', 
            name_en: 'Artisanal Couscous (Hard Wheat)', 
            price: 450, 
            img: 'assets/images/couscous_artisanal.png', 
            seller_name: 'Maison Tradition', 
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' 
        }
    ];

    function renderCategories() {
        const scroller = document.getElementById('categoryScroller');
        if (!scroller) return;
        const currentLang = localStorage.getItem('preferred-lang') || 'fr';
        
        scroller.innerHTML = categories.map(cat => `
            <div class="cat-item ${cat.id === currentCategory ? 'active' : ''}" onclick="switchCategory('${cat.id}')">
                <div class="cat-img-wrapper">
                    <img src="${cat.img}" alt="${cat.name_fr}">
                </div>
                <span>${currentLang === 'fr' ? cat.name_fr : cat.name_en}</span>
            </div>
        `).join('');
    }

    function renderProducts() {
        // Get user products and honor the producer's choice
        const userProducts = JSON.parse(localStorage.getItem('userProducts')) || [];
        
        // Remove old auto-guess logic and keep existing cat or default to artisanal
        const mappedUserProducts = userProducts.map(p => {
            if (!p.cat) p.cat = 'artisanal';
            return p;
        });

        const allProducts = [...defaultProducts, ...mappedUserProducts];
        const shopTitle = document.getElementById('shop-title');
        const shopGrid = document.getElementById('shop-grid');
        const currentLang = localStorage.getItem('preferred-lang') || 'fr';

        if (shopTitle) {
            const selectedCat = categories.find(c => c.id === currentCategory);
            if (selectedCat) {
                shopTitle.textContent = currentLang === 'fr' ? 
                    (currentCategory === 'all' ? 'Tous nos Produits Authentiques' : `Nos ${selectedCat.name_fr} d'Algérie`) : 
                    (currentCategory === 'all' ? 'All Authentic Products' : `Our Algerian ${selectedCat.name_en}`);
            }
        }

        const filteredProducts = currentCategory === 'all' ? allProducts : allProducts.filter(p => p.cat === currentCategory);

        if (shopGrid) {
            if (filteredProducts.length === 0) {
                shopGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 60px; color: #888; font-size: 1.1rem;">
                    <i class="fa-solid fa-box-open" style="display: block; font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i>
                    Aucun produit trouvé dans cette catégorie pour le moment.
                </p>`;
                return;
            }

            shopGrid.innerHTML = filteredProducts.map(p => `
                <div class="product-card" style="animation: fadeIn 0.5s ease-out forwards;">
                    <a href="product-details.html?id=${p.id}" style="text-decoration: none;">
                        <div class="card-img" style="background-image: url('${p.img}'); background-size: cover; background-position: center; background-repeat: no-repeat; background-color: #fff;">
                            <span class="stock" data-i18n="in-stock">${p.quantity > 0 ? 'En stock' : 'Stock limité'}</span>
                            <div class="purity-badge" style="position: absolute; bottom: 10px; right: 10px; background: rgba(255,255,255,0.95); padding: 5px 10px; border-radius: 20px; font-size: 0.65rem; font-weight: 700; color: #1a240f; border: 1px solid var(--primary); display: flex; align-items: center; gap: 5px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                                <i class="fa-solid fa-certificate" style="color: #d4af37;"></i> 100% AUTHENTIQUE
                            </div>
                        </div>
                    </a>
                    <div class="card-content">
                        <h4 style="cursor: pointer; margin-bottom: 8px;" onclick="window.location.href='product-details.html?id=${p.id}'">${currentLang === 'fr' ? (p.name_fr || p.name) : (p.name_en || p.name)}</h4>
                        <div class="price-action" style="margin-top: auto;">
                            <span class="price">${p.price.toLocaleString()} <small>DZD</small></span>
                            <button class="add-to-cart" data-name="${p.name_fr || p.name}" data-price="${p.price}" data-image="${p.img}" data-producer="${p.producer_email || 'admin@nutriscope.dz'}">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                        <div class="seller-info" style="margin-top: 15px; padding-top: 10px; border-top: 1px solid #f0f0f0;">
                            <div class="seller-avatar" style="background-image: url('${p.seller_img || 'https://images.unsplash.com/photo-1484156818144-ad2774569346?auto=format&fit=crop&q=80&w=100'}')"></div>
                            <span class="seller-name">${p.seller_name || 'Producteur local'}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    window.switchCategory = function(cat) {
        currentCategory = cat;
        const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?cat=' + cat;
        window.history.pushState({path:newurl},'',newurl);
        renderCategories();
        renderProducts();
        
        const activeItem = document.querySelector(`.cat-item[onclick*="${cat}"]`);
        if (activeItem) {
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    };

    renderCategories();
    renderProducts();
});
