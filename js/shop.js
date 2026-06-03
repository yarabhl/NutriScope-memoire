document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get('cat') || 'all';

    let categories = [
        { id: 'all', name_fr: 'Tout', name_en: 'All', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200' }
    ];

    let allProducts = [];

    async function loadCategories() {
        try {
            const response = await fetch('http://127.0.0.1:8080/api/categories/');
            const data = await response.json();
            const apiCategories = data.map(c => ({
                id: c.id, // Using the DB ID
                name_fr: c.name_fr,
                name_en: c.name_en,
                img: c.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200'
            }));
            categories = [{ id: 'all', name_fr: 'Tout', name_en: 'All', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200' }, ...apiCategories];
            renderCategories();
        } catch (error) {
            console.error("Error loading categories:", error);
        }
    }

    async function loadAllProducts() {
        try {
            const response = await fetch('http://127.0.0.1:8080/api/products/');
            const data = await response.json();
            allProducts = data.map(p => ({
                id: p.id,
                cat: p.category, // Assuming category is the ID from DB
                name_fr: p.name_fr,
                name_en: p.name_en || p.name_fr,
                price: parseFloat(p.price),
                img: p.image_url,
                seller_name: p.producer_details ? (p.producer_details.producer_name || p.producer_details.username) : 'NutriScope',
                seller_img: p.producer_details ? (p.producer_details.image_url || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100') : 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
            }));
            renderProducts();
        } catch (error) {
            console.error("Error loading products:", error);
        }
    }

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
        const shopTitle = document.getElementById('shop-title');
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
        renderFilteredProducts(filteredProducts);
    }

    function renderFilteredProducts(products) {
        const shopGrid = document.getElementById('shop-grid');
        const currentLang = localStorage.getItem('preferred-lang') || 'fr';

        if (shopGrid) {
            if (products.length === 0) {
                shopGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 60px; color: #888; font-size: 1.1rem;">
                    <i class="fa-solid fa-box-open" style="display: block; font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i>
                    Aucun produit trouvé pour le moment.
                </p>`;
                return;
            }

            shopGrid.innerHTML = products.map(p => `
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
                            <button class="add-to-cart" data-id="${p.id}" data-name="${p.name_fr || p.name}" data-price="${p.price}" data-image="${p.img}" data-producer="${p.producer_email || 'admin@nutriscope.dz'}">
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

    // --- Search & Autocomplete Suggestions Logic ---
    const searchInput = document.querySelector('.search-bar input');
    const searchBar = document.querySelector('.search-bar');
    
    // Create suggestions dropdown container dynamically
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'search-suggestions';
    if (searchBar) {
        searchBar.appendChild(suggestionsContainer);
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLowerCase();
            if (!query) {
                suggestionsContainer.classList.remove('active');
                suggestionsContainer.innerHTML = '';
                renderProducts();
                return;
            }
            
            // Filter all products by query (cross-category search)
            const currentLang = localStorage.getItem('preferred-lang') || 'fr';
            const matchedProducts = allProducts.filter(p => {
                const name = currentLang === 'fr' ? (p.name_fr || p.name) : (p.name_en || p.name);
                return name.toLowerCase().includes(query);
            });
            
            // Render shop grid matching search query in real-time
            renderFilteredProducts(matchedProducts);
            
            // Render autocomplete suggestions dropdown
            if (matchedProducts.length > 0) {
                suggestionsContainer.innerHTML = matchedProducts.map(p => {
                    const name = currentLang === 'fr' ? (p.name_fr || p.name) : (p.name_en || p.name);
                    const categoryName = categories.find(c => c.id === p.cat)?.name_fr || p.cat;
                    return `
                        <div class="suggestion-item" data-id="${p.id}">
                            <img src="${p.img}" alt="${name}">
                            <div class="suggestion-info">
                                <h5>${name}</h5>
                                <div class="suggestion-meta">
                                    <span>${categoryName}</span>
                                    <span class="suggestion-price">${p.price.toLocaleString()} DZD</span>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
                
                suggestionsContainer.classList.add('active');
                
                // Add click events to suggestion items
                suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const id = item.getAttribute('data-id');
                        window.location.href = `product-details.html?id=${id}`;
                    });
                });
            } else {
                suggestionsContainer.innerHTML = `<div class="no-suggestions">${currentLang === 'fr' ? 'Aucun produit trouvé' : 'No products found'}</div>`;
                suggestionsContainer.classList.add('active');
            }
        });
        
        // Hide suggestions dropdown on click outside
        document.addEventListener('click', (e) => {
            if (searchBar && !searchBar.contains(e.target)) {
                suggestionsContainer.classList.remove('active');
            }
        });
        
        // Focus search input triggers suggestions again if query is present
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) {
                suggestionsContainer.classList.add('active');
            }
        });

        // Add Enter key event listener to go directly to the first match
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim().toLowerCase();
                if (!query) return;
                const currentLang = localStorage.getItem('preferred-lang') || 'fr';
                const matchedProducts = allProducts.filter(p => {
                    const name = currentLang === 'fr' ? (p.name_fr || p.name) : (p.name_en || p.name);
                    return name.toLowerCase().includes(query);
                });
                if (matchedProducts.length > 0) {
                    window.location.href = `product-details.html?id=${matchedProducts[0].id}`;
                }
            }
        });
    }

    window.quickView = function (id) {
        window.location.href = `product-details.html?id=${id}`;
    };

    // Load actual data from API when page starts
    loadCategories();
    loadAllProducts();

});
