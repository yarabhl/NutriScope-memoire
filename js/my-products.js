document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.getElementById('productsGrid');
    const totalCount = document.getElementById('totalProductsCount');
    const searchInput = document.getElementById('searchProducts');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const alertsContainer = document.getElementById('alertsContainer');

    let allUserProducts = [];
    let currentFilter = 'all';
    let searchTerm = '';

    async function loadProducts() {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            console.error("No access token found.");
            return;
        }

        try {
            const response = await fetch('http://127.0.0.1:8080/api/products/?producer=me', {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });

            if (!response.ok) {
                throw new Error("Failed to fetch products from backend.");
            }

            const products = await response.json();
            
            // Try to load orders to count real sales
            let realSalesMap = {};
            try {
                const ordersResponse = await fetch('http://127.0.0.1:8080/api/orders/', {
                    headers: {
                        'Authorization': 'Bearer ' + token
                    }
                });
                if (ordersResponse.ok) {
                    const orders = await ordersResponse.json();
                    orders.forEach(order => {
                        if (order.status !== 'cancelled') {
                            const items = order.items || [];
                            items.forEach(item => {
                                const prodId = item.product;
                                const qty = parseInt(item.quantity) || 0;
                                if (prodId) {
                                    realSalesMap[prodId] = (realSalesMap[prodId] || 0) + qty;
                                }
                            });
                        }
                    });
                }
            } catch (ordersError) {
                console.error("Error loading orders for sales count:", ordersError);
            }

            allUserProducts = products.map(p => {
                const reviewsKey = `product_reviews_${p.id}`;
                const localReviews = JSON.parse(localStorage.getItem(reviewsKey) || '[]');
                const reviewsCount = localReviews.length;
                const rating = reviewsCount > 0 
                    ? (localReviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount).toFixed(1) 
                    : '0.0';

                return {
                    id: p.id,
                    name: p.name_fr || p.name_en || 'Sans nom',
                    price: p.price,
                    img: p.image_url || 'placeholder.jpg',
                    stock: parseInt(p.quantity) || 0,
                    status: p.quantity > 0 ? 'available' : 'out',
                    sales: realSalesMap[p.id] || 0,
                    views: 0, // Views are not tracked, starting at 0 is the only honest way
                    reviews: reviewsCount,
                    rating: rating
                };
            });

            updateStats();
            updateAlerts();
            filterAndRender();

        } catch (error) {
            console.error("Error loading products:", error);
            if (window.showNotification) {
                window.showNotification("Erreur de connexion au serveur pour récupérer vos produits.", "error");
            }
        }
    }

    function updateStats() {
        totalCount.textContent = allUserProducts.length;
    }

    function updateAlerts() {
        alertsContainer.innerHTML = '';
        
        const lowStock = allUserProducts.filter(p => p.stock > 0 && p.stock < 5);
        const outOfStock = allUserProducts.filter(p => p.stock === 0);
        
        if (outOfStock.length > 0) {
            const div = document.createElement('div');
            div.className = 'alert-card danger';
            div.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>Vous avez ${outOfStock.length} produit(s) en rupture de stock !</span>`;
            alertsContainer.appendChild(div);
        }
        
        if (lowStock.length > 0) {
            const div = document.createElement('div');
            div.className = 'alert-card warning';
            div.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>Attention : ${lowStock.length} produit(s) ont un stock faible (moins de 5 unités).</span>`;
            alertsContainer.appendChild(div);
        }
    }

    function filterAndRender() {
        let filtered = allUserProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

        if (currentFilter === 'available') {
            filtered = filtered.filter(p => p.stock > 0);
        } else if (currentFilter === 'out') {
            filtered = filtered.filter(p => p.stock === 0);
        } else if (currentFilter === 'pending') {
            filtered = filtered.filter(p => p.status === 'pending');
        } else if (currentFilter === 'promo') {
            filtered = filtered.filter(p => p.discount);
        }

        renderGrid(filtered);
    }

    function renderGrid(products) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-box-open"></i>
                    <h3>Aucun produit trouvé</h3>
                    <p>Essayez de modifier vos filtres ou ajoutez un nouveau produit.</p>
                </div>
            `;
            return;
        }

        productsGrid.innerHTML = products.map(p => {
            const statusLabel = {
                available: { fr: 'Disponible', class: 'available' },
                out: { fr: 'Rupture', class: 'out' },
                pending: { fr: 'En attente', class: 'pending' }
            };
            
            const currentStatus = p.stock === 0 ? 'out' : (p.status || 'available');
            const status = statusLabel[currentStatus] || statusLabel.available;

            return `
                <div class="product-card-modern">
                    <div class="card-img-wrapper">
                        <img src="${p.img}" alt="${p.name}">
                        <span class="status-badge ${status.class}">${status.fr}</span>
                    </div>
                    <div class="card-body">
                        <h3>${p.name}</h3>
                        <div class="price-stock">
                            <span class="card-price">${p.price} DZD</span>
                            <span class="card-stock ${p.stock < 5 ? 'low' : ''}">
                                <i class="fa-solid fa-cubes"></i> ${p.stock} en stock
                            </span>
                        </div>
                        
                        <div class="card-stats">
                            <div class="stat-item">
                                <span class="stat-val">${p.sales}</span>
                                <span class="stat-label">Ventes</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-val">${p.views}</span>
                                <span class="stat-label">Vues</span>
                            </div>
                        </div>

                        <div class="card-rating">
                            <div class="stars">
                                ${generateStars(p.rating)}
                            </div>
                            <span class="rating-text">${p.rating} (${p.reviews} avis)</span>
                        </div>

                        <div class="card-actions">
                            <button class="btn-icon btn-edit" onclick="editProduct('${p.id}')">
                                <i class="fa-solid fa-pen"></i> Modifier
                            </button>
                            <button class="btn-icon btn-delete" onclick="deleteProduct('${p.id}')">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                            <button class="btn-icon btn-view" onclick="viewDetails('${p.id}')">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    function generateStars(rating) {
        let stars = '';
        const r = parseFloat(rating);
        for (let i = 1; i <= 5; i++) {
            if (i <= r) stars += '<i class="fa-solid fa-star"></i>';
            else if (i - 0.5 <= r) stars += '<i class="fa-solid fa-star-half-stroke"></i>';
            else stars += '<i class="fa-regular fa-star"></i>';
        }
        return stars;
    }

    window.editProduct = function(id) {
        // Mock edit functionality
        if (window.showNotification) window.showNotification('Fonction de modification bientôt disponible.', 'info');
        else alert('Modification bientôt disponible.');
    };

    window.viewDetails = function(id) {
        window.location.href = `product-details.html?id=${id}`;
    };

    window.deleteProduct = async function(id) {
        if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
            const token = localStorage.getItem('accessToken');
            if (!token) return;

            try {
                const response = await fetch(`http://127.0.0.1:8080/api/products/${id}/`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': 'Bearer ' + token
                    }
                });

                if (response.ok) {
                    await loadProducts();
                    if (window.showNotification) window.showNotification('Produit supprimé avec succès.', 'success');
                } else {
                    throw new Error("Erreur de suppression.");
                }
            } catch (err) {
                console.error(err);
                if (window.showNotification) window.showNotification('Impossible de supprimer ce produit.', 'error');
            }
        }
    };

    // Events
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value;
            filterAndRender();
        });
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.getAttribute('data-filter');
            filterAndRender();
        });
    });

    loadProducts();
});
