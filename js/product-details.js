document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const rawId = urlParams.get('id');
    const productId = rawId && rawId.startsWith('prod_') ? rawId : parseInt(rawId);

        const detailedProducts = [
        {
            id: 1,
            cat: 'artisanal',
            name_fr: 'Miel de Harmel – عسل الحرمل',
            name_en: 'Harmel Honey - Pure',
            price: 1300,
            img: 'assets/images/miel_harmel.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Harmel d’Algérie – Récolté dans les Hauts plateaux de Djelfa, ce miel clair et doux provient d’une plante rare et précieuse, offrant une saveur délicate et authentique du terroir algérien.',
            process_en: 'Harmel Honey – Harvested in the Highlands of Djelfa, this clear and mild honey comes from a rare and precious plant, offering a delicate and authentic flavor of the Algerian terroir.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 2,
            cat: 'artisanal',
            name_fr: 'Miel de Thym - عسل الزعتر',
            name_en: 'Thyme Honey',
            price: 1800,
            img: 'assets/images/miel_thym.png',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Thym d’Algérie – Un miel pur et aromatique issu des fleurs de thym des hauts plateaux algériens. Sa saveur intense et légèrement épicée en fait un allié idéal pour sucrer naturellement vos boissons et agrémenter vos recettes.',
            process_en: 'Thyme Honey – A pure and aromatic honey from thyme flowers of the Algerian highlands. Its intense and slightly spicy flavor makes it an ideal ally to naturally sweeten your drinks and enhance your recipes.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 11,
            cat: 'artisanal',
            name_fr: 'Huile d\'Olive de Kabylie',
            name_en: 'Kabyle Olive Oil',
            price: 1400,
            img: 'assets/images/huile_olive_kabylie.png',
            seller_name: 'Massinissa Tizi',
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Olives cueillies à la main et pressées dans les 24 heures suivant la récolte.',
            process_en: 'Olives hand-picked and pressed within 24 hours of harvest.',
            story_fr: 'Un produit fruit d\'une terre généreuse et d\'un travail rigoureux.',
            story_en: 'A product from a generous land and rigorous work.'
        },
        {
            id: 30,
            cat: 'primary',
            name_fr: 'Dattes Deglet Nour de Tolga',
            name_en: 'Deglet Nour Dates - Tolga',
            price: 850,
            img: 'assets/images/dattes_deglet_nour.png',
            seller_name: 'Palmeraie Biskra',
            seller_img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Dattes mûries naturellement sur le palmier et récoltées avec soin.',
            process_en: 'Dates naturally ripened on the palm and carefully harvested.',
            story_fr: 'La Deglet Nour est la reine des dattes de Biskra.',
            story_en: 'Deglet Nour is the queen of dates from Biskra.'
        },
        {
            id: 40,
            cat: 'artisanal',
            name_fr: 'Couscous Artisanal (Blé Dur)',
            name_en: 'Artisanal Couscous (Hard Wheat)',
            price: 450,
            img: 'assets/images/couscous_artisanal.png',
            seller_name: 'Maison Tradition',
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Roulé à la main traditionnellement par des artisanes.',
            process_en: 'Hand-rolled traditionally by craftswomen.',
            story_fr: 'Un savoir-faire transmis de génération en génération.',
            story_en: 'Expertise passed down from generation to generation.'
        }
    ];

    const container = document.getElementById('product-details-container');
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    function renderDetails(product) {
        if (!product) {
            container.innerHTML = `<div class="error-msg">Produit non trouvé. <a href="shop.html">Retour à la boutique</a></div>`;
            return;
        }

        const name = lang === 'fr' ? (product.name_fr || product.name) : (product.name_en || product.name);
        const process = lang === 'fr' ? product.process_fr : product.process_en;
        const story = lang === 'fr' ? product.story_fr : product.story_en;

        container.innerHTML = `
            <div class="product-details-layout">
                <div class="details-image" style="background-image: url('${product.img}')"></div>
                <div class="details-info">
                    <span class="category-tag">${(product.cat || 'naturel').toUpperCase()}</span>
                    <h2 class="product-title">${name}</h2>
                    <div class="product-rating interactive-rating" data-id="${product.id}" style="color: #ccc; margin-top: 5px; margin-bottom: 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 0px; cursor: pointer; transition: color 0.2s;">
                        <i class="fa-solid fa-star user-star" data-val="1"></i>
                        <i class="fa-solid fa-star user-star" data-val="2"></i>
                        <i class="fa-solid fa-star user-star" data-val="3"></i>
                        <i class="fa-solid fa-star user-star" data-val="4"></i>
                        <i class="fa-solid fa-star user-star" data-val="5"></i>
                        <span class="rating-txt" style="color: #666; font-size: 0.95rem; margin-left: 8px;">Évaluez ce produit</span>
                    </div>
                    <div class="details-price">${product.price.toLocaleString()} <small>DZD</small></div>
                    
                    <div class="seller-card">
                        <div class="seller-avatar" style="background-image: url('https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100')"></div>
                        <div class="seller-meta">
                            <span class="seller-name">${product.seller_name}</span>
                            <span class="seller-badge">Producteur Vérifié</span>
                        </div>
                    </div>

                    <p class="product-story">${story}</p>

                    <div style="display:flex; gap:10px; align-items:center;">
                        <button class="cta-btn buy-btn add-to-cart" data-id="${product.id}" data-name="${name}" data-price="${product.price}" data-image="${product.img}" title="${lang === 'fr' ? 'Ajouter au Panier' : 'Add to Cart'}">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                        <button class="cta-btn cert-req-btn" onclick="requestBioCertificate(${product.id}, '${name}')" style="background:#10b981; color:white; border:none; padding:12px 20px; border-radius:12px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:8px;">
                            <i class="fa-solid fa-certificate"></i> Demander Certificat Bio
                        </button>
                    </div>
                </div>
            </div>

            <div class="details-narrative">
                <h3 class="section-title"><i class="fa-solid fa-gears"></i> Comment c'est fait ?</h3>
                <p class="narrative-text">${process}</p>
                
                <div class="info-grid">
                    <div class="info-item">
                        <i class="fa-solid fa-check-circle"></i>
                        <strong>100% Naturel</strong>
                        <p>Sans additifs ni conservateurs.</p>
                    </div>
                    <div class="info-item">
                        <i class="fa-solid fa-location-dot"></i>
                        <strong>Provenance Directe</strong>
                        <p>Circuit court garanti.</p>
                    </div>
                    <div class="info-item">
                        <i class="fa-solid fa-certificate"></i>
                        <strong>Qualité Premium</strong>
                        <p>Analyses rigoureuses.</p>
                    </div>
                </div>
                
                <a href="shop.html" class="back-btn"><i class="fa-solid fa-arrow-left"></i> Retour à la boutique</a>
            </div>
        `;
        
        // Setup interactive local rating
        const ratingEl = document.querySelector('.interactive-rating');
        const userRole = localStorage.getItem('userRole');
        
        if (ratingEl) {
            const pid = ratingEl.getAttribute('data-id');
            const stars = ratingEl.querySelectorAll('.user-star');
            const txt = ratingEl.querySelector('.rating-txt');
            const savedRating = localStorage.getItem('user_rating_' + pid);
            
            const fillStars = (val) => {
                stars.forEach(s => {
                    s.style.color = parseInt(s.getAttribute('data-val')) <= val ? '#eab308' : '#ccc';
                });
            };
            
            if (savedRating) {
                fillStars(savedRating);
                txt.textContent = 'Note moyenne : ' + savedRating + ' / 5';
                txt.style.color = '#eab308';
                txt.style.fontWeight = 'bold';
            } else {
                 if (userRole !== 'client') {
                     fillStars(0);
                     txt.textContent = 'Non évalué';
                 }
            }
            
            if (userRole === 'client') {
                stars.forEach(s => {
                    s.addEventListener('mouseover', () => fillStars(s.getAttribute('data-val')));
                    s.addEventListener('mouseout', () => fillStars(localStorage.getItem('user_rating_' + pid) || 0));
                    s.addEventListener('click', () => {
                        const val = s.getAttribute('data-val');
                        localStorage.setItem('user_rating_' + pid, val);
                        fillStars(val);
                        txt.textContent = 'Merci ! (' + val + '/5)';
                        txt.style.color = '#eab308';
                        txt.style.fontWeight = 'bold';
                    });
                });
            } else {
                ratingEl.style.cursor = 'default';
                stars.forEach(s => s.classList.remove('user-star'));
            }
        }
        
        // Initialize Reviews
        if (window.initReviews) {
            window.initReviews(product.id);
        }
    }

    async function loadProduct() {
        let product = detailedProducts.find(p => p.id === productId);

        if (!product) {
            try {
                const response = await fetch(`http://127.0.0.1:8080/api/products/${productId}/`);
                if (response.ok) {
                    const p = await response.json();
                    product = {
                        id: p.id,
                        cat: p.category_details ? p.category_details.name : 'naturel',
                        name_fr: p.name_fr || p.name_en || p.name,
                        name_en: p.name_en || p.name_fr || p.name,
                        price: parseFloat(p.price),
                        img: p.image_url || 'assets/images/photo_miel_olive.png',
                        seller_name: p.producer_details ? (p.producer_details.producer_name || p.producer_details.email) : 'Producteur Local',
                        seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
                        process_fr: p.description || 'Méthode artisanale locale.',
                        process_en: p.description || 'Local artisanal method.',
                        story_fr: 'Un produit de notre coopérative.',
                        story_en: 'A product of our cooperative.'
                    };
                }
            } catch (err) {
                console.error("Error loading product from API:", err);
            }
        }

        renderDetails(product);
    }

    loadProduct();
});

/**
 * Handle Bio Certificate Request
 */
window.requestBioCertificate = function(productId, productName) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'client') {
        window.showNotification("Veuillez vous connecter en tant que client pour demander un certificat.", "info");
        return;
    }

    const requests = JSON.parse(localStorage.getItem('certRequests') || '[]');
    
    // Check if already requested
    const existing = requests.find(r => r.productId === productId && r.clientEmail === user.email);
    if (existing) {
        window.showNotification("Vous avez déjà demandé un certificat pour ce produit.", "warning");
        return;
    }

    const newRequest = {
        id: 'CERT-' + Date.now(),
        productId: productId,
        productName: productName,
        clientName: user.name,
        clientEmail: user.email,
        date: new Date().toISOString(),
        status: 'pending',
        origin: 'Algérie (Région Nord)',
        quantity: 'N/A' // Could be tied to an actual order later
    };

    requests.push(newRequest);
    localStorage.setItem('certRequests', JSON.stringify(requests));
    
    window.showNotification("Demande de certificat envoyée au producteur !", "success");
};
