document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    const detailedProducts = [
        {
            id: 2,
            cat: 'honey',
            name_fr: 'Miel d\'Eucalyptus de Blida',
            name_en: 'Blida Eucalyptus Honey',
            price: 2200,
            img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Ahmed le Blidi',
            seller_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Récolté à froid dans les plaines de la Mitidja. Les ruches sont placées au cœur des forêts d\'eucalyptus séculaires. Extraction mécanique douce pour préserver toutes les enzymes.',
            process_en: 'Cold-harvested in the Mitidja plains. Beehives are placed in the heart of ancient eucalyptus forests. Gentle mechanical extraction to preserve all enzymes.',
            story_fr: 'Ahmed perpétue une tradition familiale de 3 générations. Son miel est réputé pour sa pureté et ses vertus respiratoires.',
            story_en: 'Ahmed continues a 3-generation family tradition. His honey is famous for its purity and respiratory benefits.'
        },
        {
            id: 3,
            cat: 'honey',
            name_fr: 'Miel de Lavande des Aurès',
            name_en: 'Aurès Lavender Honey',
            price: 2800,
            img: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Fatima Batni',
            seller_img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Transhumance des ruches vers les hauts plateaux des Aurès pendant la floraison de la lavande sauvage. Récolte manuelle en fin d\'été.',
            process_en: 'Transhumance of hives to the Aurès highlands during wild lavender blooming. Manual harvest at the end of summer.',
            story_fr: 'Fatima gère une coopérative de femmes dans les Aurès, alliant savoir-faire ancestral et autonomisation locale.',
            story_en: 'Fatima manages a women\'s cooperative in the Aurès, combining ancestral knowledge with local empowerment.'
        },
        {
            id: 4,
            cat: 'honey',
            name_fr: 'Miel Multiflora de Kabylie',
            name_en: 'Kabylie Multiflora Honey',
            price: 1800,
            img: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Mohamed Kabyle',
            seller_img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Une mosaïque de fleurs de montagne. Récolte artisanale respectueuse du cycle naturel des abeilles, sans aucun filtrage intensif.',
            process_en: 'A mosaic of mountain flowers. Artisanal harvest respecting the bees\' natural cycle, without any intensive filtering.',
            story_fr: 'Mohamed est un passionné qui élève ses abeilles loin de toute pollution urbaine, dans les montagnes du Djurdjura.',
            story_en: 'Mohamed is a passionate beekeeper raising his bees far from any urban pollution, in the Djurdjura mountains.'
        },
        {
            id: 5,
            cat: 'oil',
            name_fr: 'Huile d\'Olive Vierge (Kabylie)',
            name_en: 'Kabylie Extra Virgin Olive Oil',
            price: 1200,
            img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Rabah d\'Akbou',
            seller_img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Olives cueillies à la main et pressées dans les 24 heures suivant la récolte. Méthode d\'extraction à froid uniquement.',
            process_en: 'Olives hand-picked and pressed within 24 hours of harvest. Cold extraction method only.',
            story_fr: 'Issu de l\'huilerie traditionnelle de Rabah, ce produit est le fruit d\'une terre généreuse et d\'un travail rigoureux.',
            story_en: 'From Rabah\'s traditional oil mill, this product is the fruit of a generous land and rigorous work.'
        },
        {
            id: 6,
            cat: 'oil',
            name_fr: 'Huile d\'Olive Bio de Biskra',
            name_en: 'Biskra Organic Olive Oil',
            price: 1500,
            img: 'https://images.unsplash.com/photo-1590779033100-9f60702a053b?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Yacine Saharien',
            seller_img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Culture biologique certifiée au pied de l\'Atlas saharien. Des oliviers gorgés de soleil pour une huile aux arômes fruités intenses.',
            process_en: 'Certified organic farming at the foot of the Saharan Atlas. Sun-drenched olive trees for an oil with intense fruity aromas.',
            story_fr: 'Yacine a transformé les terres familiales en un modèle d\'agriculture durable et biologique.',
            story_en: 'Yacine transformed family lands into a model of sustainable and organic agriculture.'
        },
        {
            id: 7,
            cat: 'oil',
            name_fr: 'Huile Traditionnelle du Dahra',
            name_en: 'Dahra Traditional Olive Oil',
            price: 900,
            img: 'https://images.unsplash.com/photo-1563200729-06795e04937f?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Zohra de Mosta',
            seller_img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Héritage des plaines du Dahra. Pressage traditionnel à la meule de pierre, conservant le goût authentique de l\'olive locale.',
            process_en: 'Heritage from the Dahra plains. Traditional stone-mill pressing, preserving the authentic taste of the local olive.',
            story_fr: 'Zohra veille à ce que chaque bouteille reflète la richesse de sa région et le respect des traditions.',
            story_en: 'Zohra ensures that every bottle reflects the richness of her region and respect for traditions.'
        },
        {
            id: 8,
            cat: 'honey',
            name_fr: 'Miel de Jujubier (Sidr) d\'El Oued',
            name_en: 'El Oued Sidr Honey',
            price: 4500,
            img: 'https://images.unsplash.com/photo-1574087950005-4cd95ddb3cc3?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Tarik Soufi',
            seller_img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Récolté dans le Sahara algérien, ce miel est issu des fleurs de jujubier sauvage. Extraction artisanale.',
            process_en: 'Harvested in the Algerian Sahara, this honey comes from wild jujube flowers. Artisanal extraction.',
            story_fr: 'Tarik perpétue les méthodes traditionnelles des nomades pour obtenir ce miel rare et précieux.',
            story_en: 'Tarik perpetuates the traditional nomad methods to obtain this rare and precious honey.'
        },
        {
            id: 9,
            cat: 'honey',
            name_fr: 'Miel de Thym Sauvage du Djurdjura',
            name_en: 'Djurdjura Wild Thyme Honey',
            price: 3200,
            img: 'https://images.unsplash.com/photo-1550081699-cb7f9b8c9462?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Idir Ath Yenni',
            seller_img: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Butiné sur les pentes rocailleuses du Djurdjura. Récolté à la main en été.',
            process_en: 'Foraged on the rocky slopes of Djurdjura. Hand-harvested in summer.',
            story_fr: 'Idir est un apiculteur passionné des montagnes de Kabylie, respectant le rythme naturel de ses abeilles.',
            story_en: 'Idir is a passionate beekeeper from the Kabylie mountains, respecting the natural rhythm of his bees.'
        },
        {
            id: 10,
            cat: 'honey',
            name_fr: 'Miel d\'Oranger de Boufarik',
            name_en: 'Boufarik Orange Blossom Honey',
            price: 2500,
            img: 'https://images.unsplash.com/photo-1587049352847-4d4b122aa6e8?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Amine Mitidja',
            seller_img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Produit au cœur de la plaine de la Mitidja pendant la floraison des orangers.',
            process_en: 'Produced in the heart of the Mitidja plain during orange blossom season.',
            story_fr: 'Amine et sa famille cultivent des agrumes et élèvent des abeilles depuis des décennies.',
            story_en: 'Amine and his family have been cultivating citrus fruits and keeping bees for decades.'
        },
        {
            id: 11,
            cat: 'oil',
            name_fr: 'Huile d\'Olive Extra Vierge de Tizi Ouzou',
            name_en: 'Tizi Ouzou Extra Virgin Olive Oil',
            price: 1400,
            img: 'https://images.unsplash.com/photo-1520023192243-7ebb66861ca0?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Massinissa Tizi',
            seller_img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Olives récoltées à la main dans les vergers de montagne et pressées à froid le jour même.',
            process_en: 'Hand-picked olives from mountain orchards, cold-pressed on the same day.',
            story_fr: 'Massinissa utilise un moulin traditionnel pour extraire une huile au goût fruité et intense.',
            story_en: 'Massinissa uses a traditional mill to extract an oil with an intense, fruity taste.'
        },
        {
            id: 12,
            cat: 'oil',
            name_fr: 'Huile 1ère Pression à Froid de Jijel',
            name_en: 'Jijel First Cold Pressed Olive Oil',
            price: 1350,
            img: 'https://images.unsplash.com/photo-1606132785535-64906f2e82ce?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Salim Jijli',
            seller_img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Issue des oliveraies côtières de Jijel, cette huile est obtenue par première pression à froid.',
            process_en: 'From the coastal olive groves of Jijel, this oil is obtained by first cold pressing.',
            story_fr: 'Salim partage avec fierté l\'héritage de sa région à travers cette huile douce et parfumée.',
            story_en: 'Salim proudly shares his region\'s heritage through this sweet and fragrant oil.'
        },
        {
            id: 13,
            cat: 'oil',
            name_fr: 'Huile d\'Olive de Montagne (Béjaïa)',
            name_en: 'Bejaia Mountain Olive Oil',
            price: 1250,
            img: 'https://images.unsplash.com/photo-1558980838-842c5bda5ab2?auto=format&fit=crop&q=80&w=600',
            seller_name: 'Syphax Bgayet',
            seller_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
            process_fr: 'Récolte tardive dans la vallée de la Soummam pour une huile douce sans amertume. Pressage mécanique.',
            process_en: 'Late harvest in the Soummam valley for a sweet oil without bitterness. Mechanical pressing.',
            story_fr: 'Syphax garantit une production 100% naturelle et artisanale, de l\'arbre à la bouteille.',
            story_en: 'Syphax guarantees a 100% natural and artisanal production, from tree to bottle.'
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
        
        // Initialize Reviews
        if (window.initReviews) {
            window.initReviews(product.id);
        }
    } else {
        container.innerHTML = `<div class="error-msg">Produit non trouvé. <a href="shop.html">Retour à la boutique</a></div>`;
    }
});
