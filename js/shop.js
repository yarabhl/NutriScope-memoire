document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get('cat') || 'honey';

    // --- Premium Default Products (Authentic Algeria) ---
    const defaultProducts = [
        // HONEY Category
        { 
            id: 1, cat: 'honey', 
            name_fr: 'Miel de Jujubier (Sidr) 100% Pur d\'Algérie', 
            name_en: '100% Pure Algerian Sidr Honey', 
            price: 4500, 
            img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Tarik le Soufi (El Oued)', 
            seller_img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 2, cat: 'honey', 
            name_fr: 'Miel d\'Eucalyptus Naturel de Blida', 
            name_en: 'Natural Blida Eucalyptus Honey', 
            price: 2200, 
            img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Ahmed El Blidi (Mitidja)', 
            seller_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 3, cat: 'honey', 
            name_fr: 'Miel de Thym Sauvage du Djurdjura', 
            name_en: 'Wild Djurdjura Thyme Honey', 
            price: 3200, 
            img: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Idir Ath Yenni (Kabylie)', 
            seller_img: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=100' 
        },
        // OIL Category
        { 
            id: 4, cat: 'oil', 
            name_fr: 'Huile d\'Olive Kabyle (Pressée à l\'Ancienne)', 
            name_en: 'Traditional Kabyle Olive Oil', 
            price: 1400, 
            img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Massinissa Tizi (Tizi Ouzou)', 
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
        },
        { 
            id: 5, cat: 'oil', 
            name_fr: 'Huile d\'Olive du Dahra (100% Artisanale)', 
            name_en: '100% Artisanal Dahra Olive Oil', 
            price: 950, 
            img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800', 
            seller_name: 'Zohra Mosta (Mostaganem)', 
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' 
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
    }

    // Expose category switcher globally for the tabs
    window.switchCategory = function(cat) {
        currentCategory = cat;
        // Update URL without reloading
        const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?cat=' + cat;
        window.history.pushState({path:newurl},'',newurl);
        
        // Update active class on buttons
        document.querySelectorAll('.cat-tab').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`.cat-tab[onclick*="${cat}"]`).classList.add('active');
        
        renderProducts();
    };

    renderProducts();
});
