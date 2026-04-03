document.addEventListener('DOMContentLoaded', () => {
    // --- Gestion du panier ---
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartCountElement = document.querySelector('.cart-count');
    
    function updateCartCount() {
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            cartCountElement.style.transform = 'scale(1.5)';
            setTimeout(() => { cartCountElement.style.transform = 'scale(1)'; }, 300);
        }
    }
    
    updateCartCount();

    // --- User Profile Badge Logic ---
    function updateHeaderProfile() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const topNavList = document.querySelector('.top-nav ul');
        
        if (user && topNavList) {
            // Remove existing login links if any
            const loginLink = document.querySelector('.login-btn');
            // We keep sidebar links but we add a badge to top-nav
            
            // Extract initials
            const nameParts = user.name.split(' ');
            let initials = '';
            if (nameParts.length >= 2) {
                initials = nameParts[0][0] + nameParts[1][0];
            } else {
                initials = user.name.substring(0, 2);
            }
            initials = initials.toUpperCase();

            // Create Profile Badge
            const profileLi = document.createElement('li');
            profileLi.className = 'nav-user-profile';
            profileLi.innerHTML = `
                <div class="user-badge-container">
                    <div class="user-initials-circle">${initials}</div>
                    <i class="fa-solid fa-circle-user profile-icon-overlay"></i>
                </div>
                <div class="user-dropdown">
                    <span class="user-welcome">Bonjour, ${user.name.split(' ')[0]}</span>
                    <hr>
                    <a href="#" onclick="localStorage.removeItem('currentUser'); location.reload();">Déconnexion</a>
                </div>
            `;
            topNavList.appendChild(profileLi);
        }
    }

    updateHeaderProfile();

    window.showNotification = function (message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    };

    window.addToCart = function (name, price, image) {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price: parseFloat(price), image, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Visual feedback
        window.showNotification(`${name} ajouté au panier !`);
    };

    document.addEventListener('click', function (e) {
        const button = e.target.closest('.add-to-cart');
        if (button) {
            e.preventDefault();
            const productName = button.getAttribute('data-name') || 'Produit';
            const productPrice = button.getAttribute('data-price') || 0;
            const productImage = button.getAttribute('data-image') || 'placeholder.jpg';

            button.style.transform = 'scale(0.8)';
            setTimeout(() => { 
                button.style.transform = 'scale(1.1)'; 
                window.addToCart(productName, productPrice, productImage);
            }, 100);

            const icon = button.querySelector('i');
            if (icon) {
                const oldClass = icon.classList.contains('fa-plus') ? 'fa-plus' : (icon.classList.contains('fa-cart-plus') ? 'fa-cart-plus' : 'fa-check');
                icon.classList.remove(oldClass);
                icon.classList.add('fa-check');
                button.classList.add('added');
                
                setTimeout(() => {
                    icon.classList.remove('fa-check');
                    icon.classList.add(oldClass);
                    button.classList.remove('added');
                    button.style.transform = '';
                }, 1500);
            }
        }
    });

    // --- Navigation ---
    const navItems = document.querySelectorAll('.nav-menu li');
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            // Note: On laisse le comportement par défaut si c'est un lien réel vers une autre page
            if (this.querySelector('a').getAttribute('href') === '#') {
                e.preventDefault();
                navItems.forEach(n => n.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // --- Système de Traduction (i18n) ---
    const translations = {
        fr: {
            "search-placeholder": "Rechercher des produits sains, miel, olives...",
            "cart-text": " Panier ",
            "login-text": " Espace Client",
            "nav-home": "Accueil",
            "nav-contact": "Contact",
            "nav-faq": "FAQ",
            "nav-blog": "Blog",
            "nav-lang": "Langue",
            "shop-title-honey": "Miels Artisanaux d'Algérie",
            "shop-title-oil": "Huiles d'Olive Premium d'Algérie",
            "shop-subtitle": "Provenance directe des producteurs locaux, tradition et qualité garanties.",
            "filter-all": "Tous les Produits",
            "filter-honey": "Miel",
            "filter-oil": "Huile d'Olive",
            "currency": "DZD",
            "add-to-cart": "Ajouter au Panier",
            "return": "Retour",
            "nav-home": "Accueil",
            "nav-account": "Mon Compte",
            "sidebar-store": " Boutique",
            "sidebar-ai": " NutriScope AI",
            "sidebar-benefits": " Bienfaits Naturels",
            "sidebar-nutrition": " Nutrition Naturelle",
            "sidebar-agri": " Agro. Traditionnel",
            "sidebar-track": " Suivi de Livraison",
            "sidebar-about": " À Propos de Nous",
            "hero-title": "Trésors Purs et Naturels",
            "hero-p": "Découvrez des huiles d'olive premium et des miels artisanaux provenant directement de producteurs de confiance à travers le pays. Chaque produit raconte une histoire de tradition et de qualité.",
            "btn-shop": "Faire son shopping ",
            "section-recommended": "Produits Recommandés",
            "view-all": "Voir tout",
            "cat-nutrition": "Nutrition Naturelle",
            "cat-agri": "Agro. Traditionnel",
            "product-honey": "Miel de Lavande des Aurès",
            "product-oil": "Huile d'Olive Vierge (Kabylie)",
            "product-sidr": "Miel de Jujubier (Sidr) d'El Oued",
            "product-tizi": "Huile d'Olive Extra Vierge de Tizi Ouzou",
            "in-stock": "En stock",
            "add-cart": "Ajouter au panier",
            "benefits-guide": "Guide Interactif des Bienfaits",
            "return": " Retour",
            "honey-benefits-title": "Les bienfaits du Miel",
            "oil-benefits-title": "Les bienfaits de l'Huile",
            "health-benefits": "Bienfaits pour la Santé",
            "skin-benefits": "Bienfaits pour la Peau",
            "hair-benefits": "Bienfaits pour les Cheveux",
            "benefit-immunity": " Immunité renforcée",
            "benefit-energy": " Énergie immédiate",
            "benefit-digestion": " Aide à la digestion",
            "benefit-hydration": " Hydratation naturelle",
            "benefit-healing": " Cicatrisation rapide",
            "benefit-acne": " Effet anti-acné",
            "benefit-shine": " Brillance éclatante",
            "benefit-soft": " Adoucit la fibre",
            "benefit-dandruff": " Anti-pelliculaire",
            "benefit-cardio": " Santé cardiovasculaire",
            "benefit-anti-inflam": " Anti-inflammatoire",
            "benefit-antiox": " Antioxydants puissants",
            "benefit-nutrition": " Nutrition intense",
            "benefit-elasticity": " Élasticité retrouvée",
            "benefit-uv": " Protection UV",
            "benefit-repair": " Pointes réparées",
            "benefit-volume": " Volume naturel",
            "benefit-growth": " Stimule la pousse"
        },
        en: {
            "search-placeholder": "Search healthy products, honey, olives...",
            "cart-text": " Cart ",
            "login-text": " Client Area",
            "nav-home": "Home",
            "nav-account": "My Account",
            "nav-contact": "Contact",
            "nav-faq": "FAQ",
            "nav-blog": "Blog",
            "nav-lang": "Language",
            "shop-title-honey": "Algerian Artisan Honeys",
            "shop-title-oil": "Premium Algerian Olive Oils",
            "shop-subtitle": "Source directly from local producers with tradition and quality.",
            "filter-all": "All Products",
            "filter-honey": "Honey",
            "filter-oil": "Olive Oil",
            "currency": "DZD",
            "add-to-cart": "Add to Cart",
            "return": "Return",
            "sidebar-store": " Shop",
            "sidebar-ai": " NutriScope AI",
            "sidebar-benefits": " Natural Benefits",
            "sidebar-nutrition": " Natural Nutrition",
            "sidebar-agri": " Trad. Agri-food",
            "sidebar-track": " Order Tracking",
            "sidebar-about": " About Us",
            "hero-title": "Pure and natural treasures",
            "hero-p": "Discover premium olive oils and artisan honeys sourced directly from trusted producers around the country. Every product tells a story of tradition and quality.",
            "btn-shop": "Go Shopping ",
            "section-recommended": "Recommended Products",
            "view-all": "View all",
            "cat-nutrition": "Natural Nutrition",
            "cat-agri": "Trad. Agri-food",
            "product-honey": "Aurès Lavender Honey",
            "product-oil": "Kabylie Extra Virgin Olive Oil",
            "product-sidr": "El Oued Sidr Honey",
            "product-tizi": "Tizi Ouzou Extra Virgin Olive Oil",
            "in-stock": "In stock",
            "add-cart": "Add to cart",
            "benefits-guide": "Interactive Benefits Guide",
            "return": " Back",
            "honey-benefits-title": "Benefits of Honey",
            "oil-benefits-title": "Benefits of Oil",
            "health-benefits": "Health Benefits",
            "skin-benefits": "Skin Benefits",
            "hair-benefits": "Hair Benefits",
            "benefit-immunity": " Strengthened immunity",
            "benefit-energy": " Immediate energy",
            "benefit-digestion": " Aids digestion",
            "benefit-hydration": " Natural hydration",
            "benefit-healing": " Fast healing",
            "benefit-acne": " Anti-acne effect",
            "benefit-shine": " Radiant shine",
            "benefit-soft": " Softens fiber",
            "benefit-dandruff": " Anti-dandruff",
            "benefit-cardio": " Cardiovascular health",
            "benefit-anti-inflam": " Anti-inflammatory",
            "benefit-antiox": " Powerful antioxidants",
            "benefit-nutrition": " Intense nutrition",
            "benefit-elasticity": " Regained elasticity",
            "benefit-uv": " UV protection",
            "benefit-repair": " Repaired tips",
            "benefit-volume": " Natural volume",
            "benefit-growth": " Stimulates growth"
        }
    };

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' && el.type === 'text') {
                    el.placeholder = translations[lang][key];
                } else {
                    // Préserver les icônes si présentes
                    const icon = el.querySelector('i');
                    if (icon) {
                        el.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE) {
                                node.textContent = translations[lang][key];
                            }
                        });
                    } else {
                        el.textContent = translations[lang][key];
                    }
                }
            }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        localStorage.setItem('preferred-lang', lang);
    }

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            updateLanguage(btn.getAttribute('data-lang'));
        });
    });

    const savedLang = localStorage.getItem('preferred-lang') || 'fr';
    updateLanguage(savedLang);
});
