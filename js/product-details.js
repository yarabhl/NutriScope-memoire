document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

        const detailedProducts = [
        {
            id: 1,
            cat: 'honey',
            name_fr: 'Miel de Harmel – عسل الحرمل',
            name_en: 'Miel de Harmel – عسل الحرمل',
            price: 1300,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2020/06/Harmel.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Harmel d’Algérie – Récolté dans les Hauts plateaux de Djelfa, ce miel clair et doux provient d’une plante rare et précieuse, offrant une saveur délicate et authentique du terroir algérien.',
            process_en: 'Miel de Harmel d’Algérie – Récolté dans les Hauts plateaux de Djelfa, ce miel clair et doux provient d’une plante rare et précieuse, offrant une saveur délicate et authentique du terroir algérien.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 2,
            cat: 'honey',
            name_fr: 'Miel de Thym - عسل الزعتر',
            name_en: 'Miel de Thym - عسل الزعتر',
            price: 1800,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Thym-scaled.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Thym d’Algérie – Un miel pur et aromatique issu des fleurs de thym des hauts plateaux algériens. Sa saveur intense et légèrement épicée en fait un allié idéal pour sucrer naturellement vos boissons et agrémenter vos recettes.',
            process_en: 'Miel de Thym d’Algérie – Un miel pur et aromatique issu des fleurs de thym des hauts plateaux algériens. Sa saveur intense et légèrement épicée en fait un allié idéal pour sucrer naturellement vos boissons et agrémenter vos recettes.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 3,
            cat: 'honey',
            name_fr: 'Miel multifleurs - عسل متعدد ازهار',
            name_en: 'Miel multifleurs - عسل متعدد ازهار',
            price: 1500,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Multifleurs-scaled.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Découvrez l’authenticité du Miel Multi-Fleurs d’Algérie La Miellée, récolté dans les vastes plaines fleuries du pays. Ce miel 100 % naturel reflète la diversité florale et le savoir-faire traditionnel des apiculteurs algériens.Le Miel Multi-Fleurs d’Algérie La Miellée est issu du butinage des fleurs sauvages qui tapissent les plaines et les vallées d’Algérie. Cette grande variété florale confère au miel une richesse aromatique et chromatique unique, véritable témoignage de la biodiversité locale.Récolté avec soin par des apiculteurs passionnés, chaque pot incarne la tradition apicole algérienne et l’engagement pour une production respectueuse de l’environnement. Sa texture onctueuse et sa couleur dorée reflètent la pureté d’un produit brut et authentique.Caractéristiques :Origine : Algérie – plaines et zones florales sauvagesType : Miel multi-fleursRécolte : Artisanale, respectueuse de l’environnementEngagement qualité :La Miellée s’engage à préserver la pureté et l’authenticité de son Miel Multi-Fleurs. Chaque pot est minutieusement contrôlé afin de garantir une traçabilité complète et un respect total du savoir-faire traditionnel.',
            process_en: 'Découvrez l’authenticité du Miel Multi-Fleurs d’Algérie La Miellée, récolté dans les vastes plaines fleuries du pays. Ce miel 100 % naturel reflète la diversité florale et le savoir-faire traditionnel des apiculteurs algériens.Le Miel Multi-Fleurs d’Algérie La Miellée est issu du butinage des fleurs sauvages qui tapissent les plaines et les vallées d’Algérie. Cette grande variété florale confère au miel une richesse aromatique et chromatique unique, véritable témoignage de la biodiversité locale.Récolté avec soin par des apiculteurs passionnés, chaque pot incarne la tradition apicole algérienne et l’engagement pour une production respectueuse de l’environnement. Sa texture onctueuse et sa couleur dorée reflètent la pureté d’un produit brut et authentique.Caractéristiques :Origine : Algérie – plaines et zones florales sauvagesType : Miel multi-fleursRécolte : Artisanale, respectueuse de l’environnementEngagement qualité :La Miellée s’engage à préserver la pureté et l’authenticité de son Miel Multi-Fleurs. Chaque pot est minutieusement contrôlé afin de garantir une traçabilité complète et un respect total du savoir-faire traditionnel.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 4,
            cat: 'honey',
            name_fr: 'Miel de Chardon - عسل الشوكيات',
            name_en: 'Miel de Chardon - عسل الشوكيات',
            price: 1300,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Chardon-scaled.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Chardon d’Algérie – Un miel rare et raffiné issu des steppes sauvages algériennes, aux notes douces et florales, idéal pour sucrer naturellement vos boissons et sublimer vos recettes.',
            process_en: 'Miel de Chardon d’Algérie – Un miel rare et raffiné issu des steppes sauvages algériennes, aux notes douces et florales, idéal pour sucrer naturellement vos boissons et sublimer vos recettes.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 5,
            cat: 'honey',
            name_fr: 'Miel de fleurs d\'oranger - عسل ازهار البرتقال',
            name_en: 'Miel de fleurs d\'oranger - عسل ازهار البرتقال',
            price: 1200,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Oranger-scaled.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Fleurs d’Oranger d’Algérie – Un miel délicat et parfumé issu des orangeraies algériennes, aux notes florales et ensoleillées, idéal pour sucrer naturellement vos boissons et vos préparations gourmandes.',
            process_en: 'Miel de Fleurs d’Oranger d’Algérie – Un miel délicat et parfumé issu des orangeraies algériennes, aux notes florales et ensoleillées, idéal pour sucrer naturellement vos boissons et vos préparations gourmandes.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 6,
            cat: 'honey',
            name_fr: 'Miel de cresson - عسل الجرجير',
            name_en: 'Miel de cresson - عسل الجرجير',
            price: 1500,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/miel-blanc-WEBP.webp',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Cresson d’Algérie – Un miel rare et délicat, récolté dans les environnements sahariens préservés. Ses notes subtiles et sa texture onctueuse en font un produit authentique et raffiné, symbole du terroir algérien.',
            process_en: 'Miel de Cresson d’Algérie – Un miel rare et délicat, récolté dans les environnements sahariens préservés. Ses notes subtiles et sa texture onctueuse en font un produit authentique et raffiné, symbole du terroir algérien.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 7,
            cat: 'honey',
            name_fr: 'Miel d’Euphorbe – عسل اللبينة - disponible en livraison',
            name_en: 'Miel d’Euphorbe – عسل اللبينة - disponible en livraison',
            price: 1500,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2020/06/Euphorbe.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel d’Euphorbe d’Algérie – Récolté artisanalement dans les hautes plaines de El Bayadh, ce miel monofloral ambré offre une texture crémeuse et onctueuse ainsi qu’un arôme fort, épicé et caractéristique de la plante d’euphorbe.',
            process_en: 'Miel d’Euphorbe d’Algérie – Récolté artisanalement dans les hautes plaines de El Bayadh, ce miel monofloral ambré offre une texture crémeuse et onctueuse ainsi qu’un arôme fort, épicé et caractéristique de la plante d’euphorbe.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 8,
            cat: 'honey',
            name_fr: 'Miel de Montagne – عسل الجبل',
            name_en: 'Miel de Montagne – عسل الجبل',
            price: 1500,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2020/06/Montagne-scaled.jpg',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel de Montagne d’Algérie – Récolté dans les régions montagneuses de Chlef à plus de 1000 mètres d’altitude, ce miel polyfloral se distingue par sa couleur ambrée, sa texture épaisse et ses arômes riches et corsés.',
            process_en: 'Miel de Montagne d’Algérie – Récolté dans les régions montagneuses de Chlef à plus de 1000 mètres d’altitude, ce miel polyfloral se distingue par sa couleur ambrée, sa texture épaisse et ses arômes riches et corsés.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 9,
            cat: 'honey',
            name_fr: 'Miel de jujubier - عسل السدرة',
            name_en: 'Miel de jujubier - عسل السدرة',
            price: 1800,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Miel-de-jujubier.webp',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Découvrez le Miel de Jujubier d’Algérie, une délicatesse aux arômes uniques et aux multiples bienfaits pour la santé, conditionné en pot de 1Kg.',
            process_en: 'Découvrez le Miel de Jujubier d’Algérie, une délicatesse aux arômes uniques et aux multiples bienfaits pour la santé, conditionné en pot de 1Kg.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 10,
            cat: 'honey',
            name_fr: 'Miel d\'eucalyptus - عسل الكاليتوس',
            name_en: 'Miel d\'eucalyptus - عسل الكاليتوس',
            price: 1500,
            img: 'https://lamiellee.com.dz/wp-content/uploads/2024/04/Miel-deucalyptus.webp',
            seller_name: 'La Miellée',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Miel d’Eucalyptus d’Algérie – Un miel pur et naturel, aux notes légèrement mentholées issues des forêts d’eucalyptus algériennes. Idéal pour sucrer vos boissons, accompagner vos recettes ou savourer tel quel.',
            process_en: 'Miel d’Eucalyptus d’Algérie – Un miel pur et naturel, aux notes légèrement mentholées issues des forêts d’eucalyptus algériennes. Idéal pour sucrer vos boissons, accompagner vos recettes ou savourer tel quel.',
            story_fr: 'Un miel directement récolté avec savoir-faire.',
            story_en: 'Honey directly harvested with expertise.'
        },
        {
            id: 11,
            cat: 'oil',
            name_fr: 'Huile d\'Olive Kabyle',
            name_en: 'Kabylie Extra Virgin Olive Oil',
            price: 1400,
            img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Massinissa Tizi',
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Olives cueillies à la main et pressées dans les 24 heures suivant la récolte.',
            process_en: 'Olives hand-picked and pressed within 24 hours of harvest.',
            story_fr: 'Un produit fruit d\'une terre généreuse et d\'un travail rigoureux.',
            story_en: 'A product from a generous land and rigorous work.'
        },
        {
            id: 12,
            cat: 'oil',
            name_fr: 'Huile d\'Olive du Dahra',
            name_en: 'Dahra Traditional Olive Oil',
            price: 950,
            img: 'https://images.unsplash.com/photo-1563200729-06795e04937f?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Zohra Mosta',
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Pressage traditionnel à la meule de pierre, conservant le goût authentique.',
            process_en: 'Traditional stone-mill pressing, preserving the authentic taste.',
            story_fr: 'Chaque bouteille reflète la richesse de la région de Dahra.',
            story_en: 'Every bottle reflects the richness of the Dahra region.'
        }
    ];

    const product = detailedProducts.find(p => p.id === productId);
    const container = document.getElementById('product-details-container');
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    if (product) {
        const name = lang === 'fr' ? product.name_fr : product.name_en;
        const process = lang === 'fr' ? product.process_fr : product.process_en;
        const story = lang === 'fr' ? product.story_fr : product.story_en;

        container.innerHTML = `
            <div class="product-details-layout">
                <div class="details-image" style="background-image: url('${product.img}')"></div>
                <div class="details-info">
                    <span class="category-tag">${product.cat === 'honey' ? (lang === 'fr' ? 'Miel' : 'Honey') : (lang === 'fr' ? 'Huile d\'Olive' : 'Olive Oil')}</span>
                    <h2 class="product-title">${name}</h2>
                    <div class="product-rating interactive-rating" data-id="${product.id}" style="color: #ccc; margin-top: 5px; margin-bottom: 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 0px; cursor: pointer; transition: color 0.2s;">
                        <i class="fa-solid fa-star user-star" data-val="1"></i>
                        <i class="fa-solid fa-star user-star" data-val="2"></i>
                        <i class="fa-solid fa-star user-star" data-val="3"></i>
                        <i class="fa-solid fa-star user-star" data-val="4"></i>
                        <i class="fa-solid fa-star user-star" data-val="5"></i>
                        <span class="rating-txt" style="color: #666; font-size: 0.95rem; margin-left: 8px;">Évaluez ce produit</span>
                    </div>
                    <div class="details-price">${product.price} <small>DZD</small></div>
                    
                    <div class="seller-card">
                        <div class="seller-avatar" style="background-image: url('${product.seller_img}')"></div>
                        <div class="seller-meta">
                            <span class="seller-name">${product.seller_name}</span>
                            <span class="seller-badge">Producteur Vérifié</span>
                        </div>
                    </div>

                    <p class="product-story">${story}</p>

                    <button class="cta-btn buy-btn add-to-cart" data-name="${name}" data-price="${product.price}" title="${lang === 'fr' ? 'Ajouter au Panier' : 'Add to Cart'}">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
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
                txt.textContent = 'Votre note : ' + savedRating + ' / 5';
                txt.style.color = '#eab308';
                txt.style.fontWeight = 'bold';
            }
            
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
        }
        
        // Initialize Reviews
        if (window.initReviews) {
            window.initReviews(product.id);
        }
    } else {
        container.innerHTML = `<div class="error-msg">Produit non trouvé. <a href="shop.html">Retour à la boutique</a></div>`;
    }
});
