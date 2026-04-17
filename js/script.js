/**
 * NutriScope Global Script
 * Handling cart, user profile, translations and dynamic navigation.
 */

// --- Translation Data ---
// --- Translation Data ---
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
        "shop-title": "Boutique Authentique NutriScope",
        "shop-subtitle": "Provenance directe des producteurs locaux, tradition et qualité garanties.",
        "filter-all": "Tous les Produits",
        "currency": "DZD",
        "add-to-cart": "Ajouter au Panier",
        "return": "Retour",
        "nav-account": "Mon Compte",
        "sidebar-store": " Boutique",
        "sidebar-cart": " Panier",
        "sidebar-orders": " Mes commandes",
        "sidebar-tracking": " Suivi de livraison",
        "sidebar-products": " Mes produits",
        "sidebar-sales": " Mes ventes",
        "sidebar-deliveries": " Livraisons",
        "sidebar-add": " Mettre en vente",
        "hero-title": "Les Trésors de la Nature & du Terroir",
        "hero-p": "Explorez notre sélection complète de produits authentiques : du miel pur, de l'huile d'olive d'exception, des dattes savoureuses et bien plus encore, directement de nos producteurs.",
        "btn-shop": "Faire son shopping ",
        "section-recommended": "Produits Recommandés",
        "view-all": "Voir tout",
        "cat-nutrition": "Nutrition Naturelle",
        "cat-agri": "Agro. Traditionnel",
        "tagline-text": "NATURE & NUTRITION IN FOCUS",
        "in-stock": "En stock",
        "faq-title": "Foire Aux Questions",
        "faq-subtitle": "Tout ce que vous devez savoir sur nos produits et nos services.",
        "q1": "Comment garantissez-vous la qualité des produits ?",
        "a1": "Tous nos producteurs sont rigoureusement sélectionnés. Nous effectuons des visites régulières sur place et vérifions les certifications d'origine pour chaque lot d'huile et de miel.",
        "q2": "Quels sont les délais de livraison ?",
        "a2": "En général, les livraisons prennent entre 2 et 5 jours ouvrés selon votre localisation en Algérie. Vous pouvez suivre votre colis en temps réel via l'onglet \"Suivi\".",
        "q3": "Puis-je retourner un produit ouvert ?",
        "a3": "Pour des raisons d'hygiène et de sécurité alimentaire, nous ne pouvons pas accepter les retours de produits alimentaires dont le sceau de sécurité a été brisé, sauf en cas de défaut avéré du produit.",
        "logout-text": "Déconnexion",
        "q4": "Comment devenir producteur sur NutriScope ?",
        "a4": "Il suffit de vous inscrire en choisissant le compte \"Producteur\". Notre équipe examinera votre dossier et vos produits sous 48h pour valider votre boutique.",
        "p-total-products": "Total produits",
        "search-myproducts": "Rechercher un produit...",
        "th-product": "Produit",
        "th-category": "Catégorie",
        "th-price": "Prix",
        "th-stock": "Stock",
        "th-date": "Date d'ajout",
        "th-actions": "Actions",
        "add-product-title": "Mettre en vente un produit",
        "add-product-desc": "Remplissez les informations ci-dessous.",
        "sales-total": "Ventes totales",
        "sales-products": "Produits vendus",
        "sales-pending": "Commandes en attente",
        "sales-recent": "Ventes récentes",
        "loading-stats": "Chargement de vos statistiques...",
        "sidebar-dashboard": "Tableau de Bord",
        "track-page-title": "Suivi de votre livraison",
        "track-page-desc": "Entrez votre numéro de commande pour connaître l'état de l'expédition.",
        "track-input-placeholder": "Ex: NS-12345678",
        "btn-track": "Suivre",
        "track-error-msg": "Numéro de commande introuvable. Veuillez vérifier et réessayer.",
        "track-order-label": "Commande",
        "track-status-transit": "En cours d'acheminement",
        "step-confirmed-title": "Confirmée",
        "step-confirmed-desc": "Commande acceptée",
        "step-prep-title": "Préparation",
        "step-prep-desc": "Emballage en cours",
        "step-transit-title": "Expédiée",
        "step-transit-desc": "En route vers vous",
        "step-delivered-title": "Livrée",
        "step-delivered-desc": "Colis réceptionné",
        "track-updates-title": "Dernières mises à jour :",
        "track-update-1": "Le colis a quitté notre centre de distribution d'Alger.",
        "track-update-2": "Commande soigneusement préparée et emballée.",
        "track-update-3": "Commande enregistrée et confirmée.",
        "orders-subtitle": "Retrouvez ici l'état de vos achats et votre historique.",
        "loading-orders": "Chargement de vos commandes...",
        "add-product-form-title": "Mettre en vente un produit",
        "add-product-form-desc": "Partagez la qualité et la tradition de vos produits avec nos clients.",
        "form-section-general": "Informations Générales",
        "label-product-name": "Nom du Produit",
        "label-price": "Prix (DZD)",
        "label-category": "Catégorie",
        "label-qty": "Quantité disponible",
        "label-essential": "Information Essentielle",
        "form-section-story": "L'histoire du Produit",
        "label-desc": "Description & Tradition",
        "form-section-cert": "Certification & Analyse",
        "label-cert": "Certificat d'Authenticité (Optionnel)",
        "form-section-photos": "Photos du Produit",
        "account-title": "Mon Compte",
        "select-role-text": "Choisissez votre type de compte pour continuer :",
        "role-client-title": "Client",
        "role-client-desc": "Pour acheter des produits naturels et suivre vos commandes.",
        "role-producer-title": "Producteur",
        "role-producer-desc": "Pour cultiver, transformer et proposer vos produits locaux.",
        "role-delivery-title": "Livreur",
        "role-delivery-desc": "Pour assurer le transport et la livraison des produits.",
        "role-logistics-title": "Logistique",
        "role-logistics-desc": "Pour gérer les flux et coordonner les expéditions.",
        "role-warehouse-title": "Magasinier",
        "role-warehouse-desc": "Pour gérer les stocks et l'entreposage des produits.",
        "role-btn-common": "Accéder",
        "name-placeholder": "Nom complet",
        "email-placeholder": "Email",
        "password-placeholder": "Mot de passe",
        "confirm-password-placeholder": "Confirmer",
        "location-placeholder": "Localisation (Wilaya)",
        "btn-register": "Créer un compte",
        "switch-login": "Déjà un compte ? Se connecter",
        "switch-register": "Créer un nouveau compte",
        "btn-login": "Se connecter",
        "forgot-password": "Mot de passe oublié ?",
        "switch-register-producer": "Devenir producteur",
        "switch-register-delivery": "Devenir livreur",
        "switch-register-logistics": "Compte Logistique",
        "switch-register-warehouse": "Compte Magasinier",
        "email-pro-placeholder": "Email professionnel",
        "photo-label": "Ajouter une photo",
        "producer-name-placeholder": "Nom de l'exploitation",
        "phone-placeholder": "Téléphone",
        "password-error": "Les mots de passe ne correspondent pas !",
        "sidebar-orders": "Mes commandes",
        "sales-subtitle": "Suivez vos performances et gérez vos ventes.",
        "placeholder-product-name": "Ex: Nom de votre produit local",
        "placeholder-qty": "Ex: 50Kg ou litre",
        "placeholder-essential": "Ex: Caractéristique technique (Pureté, Origine...)",
        "placeholder-desc": "Racontez comment ce produit est fabriqué, son origine et ses bienfaits...",
        "btn-preview": "Aperçu",
        "btn-cancel": "Annuler",
        "btn-publish": "Ajouter le Produit"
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
        "shop-title": "NutriScope Authentic Shop",
        "shop-subtitle": "Source directly from local producers with tradition and quality.",
        "filter-all": "All Products",
        "currency": "DZD",
        "add-to-cart": "Add to Cart",
        "return": "Return",
        "nav-account": "My Account",
        "sidebar-store": " Shop",
        "sidebar-cart": " Cart",
        "sidebar-orders": " My Orders",
        "sidebar-tracking": " Tracking",
        "sidebar-products": " My Products",
        "sidebar-sales": " My Sales",
        "sidebar-deliveries": " Deliveries",
        "sidebar-add": " Sell a Product",
        "hero-title": "Nature's Finest Treasures",
        "hero-p": "Explore our full selection of authentic products: pure honey, exceptional olive oil, tasty dates and much more, directly from our producers.",
        "btn-shop": "Go Shopping ",
        "section-recommended": "Recommended Products",
        "view-all": "View all",
        "cat-nutrition": "Natural Nutrition",
        "cat-agri": "Trad. Agri-food",
        "tagline-text": "NATURE & NUTRITION IN FOCUS",
        "in-stock": "In stock",
        "faq-title": "Frequently Asked Questions",
        "faq-subtitle": "Everything you need to know about our products and services.",
        "q1": "How do you guarantee product quality?",
        "a1": "All our producers are rigorously selected. We conduct regular on-site visits and verify origin certifications for every batch of oil and honey.",
        "q2": "What are the delivery times?",
        "a2": "Generally, deliveries take between 2 to 5 business days depending on your location in Algeria. You can track your package in real-time via the \"Tracking\" tab.",
        "q3": "Can I return an opened product?",
        "a3": "For hygiene and food safety reasons, we cannot accept returns for food products where the security seal has been broken, except in cases of proven product defect.",
        "logout-text": "Logout",
        "q4": "How to become a producer on NutriScope?",
        "a4": "Simply register by choosing the \"Producer\" account. Our team will review your application and products within 48 hours to validate your shop.",
        "p-total-products": "Total products",
        "search-myproducts": "Search a product...",
        "th-product": "Product",
        "th-category": "Category",
        "th-price": "Price",
        "th-stock": "Stock",
        "th-date": "Date added",
        "th-actions": "Actions",
        "add-product-title": "Sell a product",
        "add-product-desc": "Fill in the information below.",
        "sales-total": "Total sales",
        "sales-products": "Products sold",
        "sales-pending": "Pending orders",
        "sales-recent": "Recent sales",
        "loading-stats": "Loading your statistics...",
        "sidebar-dashboard": "Dashboard",
        "track-page-title": "Track your delivery",
        "track-page-desc": "Enter your order number to check the delivery status.",
        "track-input-placeholder": "Ex: NS-12345678",
        "btn-track": "Track",
        "track-error-msg": "Order number not found. Please verify and try again.",
        "track-order-label": "Order",
        "track-status-transit": "In transit",
        "step-confirmed-title": "Confirmed",
        "step-confirmed-desc": "Order accepted",
        "step-prep-title": "Preparation",
        "step-prep-desc": "Packaging in progress",
        "step-transit-title": "Shipped",
        "step-transit-desc": "On its way to you",
        "step-delivered-title": "Delivered",
        "step-delivered-desc": "Package received",
        "track-updates-title": "Latest updates:",
        "track-update-1": "The package has left our Algiers distribution center.",
        "track-update-2": "Order carefully prepared and packaged.",
        "track-update-3": "Order registered and confirmed.",
        "orders-subtitle": "Find the status of your purchases and your history here.",
        "loading-orders": "Loading your orders...",
        "add-product-form-title": "Sell a product",
        "add-product-form-desc": "Share the quality and tradition of your products with our customers.",
        "form-section-general": "General Information",
        "label-product-name": "Product Name",
        "label-price": "Price (DZD)",
        "label-category": "Category",
        "label-qty": "Available Quantity",
        "label-essential": "Key Feature",
        "form-section-story": "Product Story",
        "label-desc": "Description & Tradition",
        "form-section-cert": "Certification & Analysis",
        "label-cert": "Authenticity Certificate (Optional)",
        "form-section-photos": "Product Photos",
        "account-title": "My Account",
        "select-role-text": "Choose your account type to continue:",
        "role-client-title": "Client",
        "role-client-desc": "To buy natural products and track your orders.",
        "role-producer-title": "Producer",
        "role-producer-desc": "To grow, process and sell your local products.",
        "role-delivery-title": "Delivery",
        "role-delivery-desc": "To ensure transport and delivery of products.",
        "role-logistics-title": "Logistics",
        "role-logistics-desc": "To manage flows and coordinate shipments.",
        "role-warehouse-title": "Warehouse",
        "role-warehouse-desc": "To manage stock and product storage.",
        "role-btn-common": "Access",
        "name-placeholder": "Full name",
        "email-placeholder": "Email",
        "password-placeholder": "Password",
        "confirm-password-placeholder": "Confirm",
        "location-placeholder": "Location (Wilaya)",
        "btn-register": "Create account",
        "switch-login": "Already have an account? Sign in",
        "switch-register": "Create a new account",
        "btn-login": "Sign in",
        "forgot-password": "Forgot password?",
        "switch-register-producer": "Become a producer",
        "switch-register-delivery": "Become a delivery person",
        "switch-register-logistics": "Logistics Account",
        "switch-register-warehouse": "Warehouse Account",
        "email-pro-placeholder": "Professional email",
        "photo-label": "Add a photo",
        "producer-name-placeholder": "Farm name",
        "phone-placeholder": "Phone",
        "password-error": "Passwords do not match!",
        "sidebar-orders": "My Orders",
        "sales-subtitle": "Track your performance and manage your sales.",
        "placeholder-product-name": "Ex: Name of your local product",
        "placeholder-qty": "Ex: 50Kg or liter",
        "placeholder-essential": "Ex: Key feature (Purity, Origin...)",
        "placeholder-desc": "Tell us how this product is made, its origin and benefits...",
        "btn-preview": "Preview",
        "btn-cancel": "Cancel",
        "btn-publish": "Add Product"
    },
    ar: {
        "search-placeholder": "ابحث عن منتجات صحية، عسل، زيتون...",
        "cart-text": " السلة ",
        "login-text": " فضاء الزبائن",
        "nav-home": "الرئيسية",
        "nav-contact": "اتصل بنا",
        "nav-faq": "الأسئلة الشائعة",
        "nav-blog": "المدونة",
        "nav-lang": "اللغة",
        "shop-title": "متجر نوتري سكوب الأصلي",
        "shop-subtitle": "مصدر مباشر من المنتجين المحليين، تقاليد وجودة مضمونة.",
        "filter-all": "كل المنتجات",
        "currency": "دج",
        "add-to-cart": "أضف إلى السلة",
        "return": "رجوع",
        "nav-account": "حسابي",
        "sidebar-store": " المتجر",
        "sidebar-cart": " السلة",
        "sidebar-orders": " طلباتي",
        "sidebar-tracking": " تتبع الشحنة",
        "sidebar-products": " منتجاتي",
        "sidebar-sales": " مبيعاتي",
        "sidebar-deliveries": " التوصيلات",
        "sidebar-add": " عرض للبيع",
        "hero-title": "كنوز الطبيعة والأرض",
        "hero-p": "استكشف مجموعتنا الكاملة من المنتجات الأصيلة: عسل نقي، زيت زيتون استثنائي، تمور لذيذة وغير ذلك الكثير، مباشرة من منتجينا.",
        "btn-shop": "ابدأ التسوق ",
        "section-recommended": "منتجات مختارة",
        "view-all": "عرض الكل",
        "cat-nutrition": "تغذية طبيعية",
        "cat-agri": "منتجات تقليدية",
        "tagline-text": "الطبيعة والتغذية في التركيز",
        "in-stock": "متوفر",
        "faq-title": "الأسئلة الشائعة",
        "faq-subtitle": "كل ما تحتاج معرفته عن منتجاتنا وخدماتنا.",
        "q1": "كيف تضمنون جودة المنتجات؟",
        "a1": "يتم اختيار جميع منتجينا بدقة. نقوم بزيارات ميدانية منتظمة ونتحقق من شهادات المنشأ لكل حصة من الزيت والعسل.",
        "q2": "ما هي مواعيد التوصيل؟",
        "a2": "بشكل عام، يستغرق التوصيل ما بين 2 إلى 5 أيام عمل حسب موقعك في الجزائر. يمكنك تتبع طردك في الوقت الفعلي عبر تبويب \"التتبع\".",
        "q3": "هل يمكنني إرجاع منتج مفتوح؟",
        "a3": "لأسباب تتعلق بالنظافة والسلامة الغذائية، لا يمكننا قبول إرجاع المنتجات الغذائية التي تم كسر ختم الأمان الخاص بها، إلا في حالة وجود عيب مثبت في المنتج.",
        "logout-text": "تسجيل الخروج",
        "q4": "كيف أصبح منتجاً على نوتري سكوب؟",
        "a4": "يكفي التسجيل باختيار حساب \"منتج\". سيقوم فريقنا بمراجعة ملفك ومنتجاتك خلال 48 ساعة لتفعيل متجرك.",
        "p-total-products": "إجمالي المنتجات",
        "search-myproducts": "ابحث عن منتج...",
        "th-product": "المنتج",
        "th-category": "الفئة",
        "th-price": "السعر",
        "th-stock": "المخزون",
        "th-date": "تاريخ الإضافة",
        "th-actions": "الإجراءات",
        "add-product-title": "عرض منتج للبيع",
        "add-product-desc": "يرجى ملء المعلومات أدناه.",
        "sales-total": "إجمالي المبيعات",
        "sales-products": "المنتجات المباعة",
        "sales-pending": "طلبات قيد الانتظار",
        "sales-recent": "المبيعات الأخيرة",
        "loading-stats": "جاري تحميل إحصائياتك...",
        "sidebar-dashboard": "لوحة القيادة",
        "track-page-title": "تتبع شحنتك",
        "track-page-desc": "أدخل رقم طلبك لمعرفة حالة التسليم.",
        "track-input-placeholder": "مثال: NS-12345678",
        "btn-track": "تتبع",
        "track-error-msg": "رقم الطلب غير موجود. يرجى التحقق والمحاولة مجدداً.",
        "track-order-label": "الطلب",
        "track-status-transit": "جاري الشحن",
        "step-confirmed-title": "مؤكد",
        "step-confirmed-desc": "تم قبول الطلب",
        "step-prep-title": "التحضير",
        "step-prep-desc": "جاري التغليف",
        "step-transit-title": "مشحون",
        "step-transit-desc": "في طريقه إليك",
        "step-delivered-title": "تم التسليم",
        "step-delivered-desc": "تم استلام الطرد",
        "track-updates-title": "آخر التحديثات:",
        "track-update-1": "غادر الطرد مركز التوزيع في الجزائر.",
        "track-update-2": "تم تحضير الطلب وتغليفه بعناية.",
        "track-update-3": "تم تسجيل الطلب وتأكيده.",
        "orders-subtitle": "اعثر هنا على حالة مشترياتك وسجلك.",
        "loading-orders": "جاري تحميل طلباتك...",
        "add-product-form-title": "عرض منتج للبيع",
        "add-product-form-desc": "شارك جودة منتجاتك مع عملائنا.",
        "form-section-general": "معلومات عامة",
        "label-product-name": "اسم المنتج",
        "label-price": "السعر (دج)",
        "label-category": "الفئة",
        "label-qty": "الكمية المتاحة",
        "label-essential": "معلومة أساسية",
        "form-section-story": "قصة المنتج",
        "label-desc": "الوصف والتقليد",
        "form-section-cert": "الشهادة والتحليل",
        "label-cert": "شهادة الأصالة (اختياري)",
        "form-section-photos": "صور المنتج",
        "account-title": "حسابي",
        "select-role-text": "اختر نوع حسابك للمتابعة:",
        "role-client-title": "زبون",
        "role-client-desc": "لشراء المنتجات الطبيعية وتتبع طلباتك.",
        "role-producer-title": "منتج",
        "role-producer-desc": "لزراعة وتحويل وعرض منتجاتك المحلية.",
        "role-delivery-title": "موصّل",
        "role-delivery-desc": "لضمان نقل وتسليم المنتجات.",
        "role-logistics-title": "لوجستيك",
        "role-logistics-desc": "لإدارة التدفقات وتنسيق الشحنات.",
        "role-warehouse-title": "مخزني",
        "role-warehouse-desc": "لإدارة المخزون وتخزين المنتجات.",
        "role-btn-common": "الدخول",
        "name-placeholder": "الاسم الكامل",
        "email-placeholder": "البريد الإلكتروني",
        "password-placeholder": "كلمة المرور",
        "confirm-password-placeholder": "تأكيد",
        "location-placeholder": "الولاية",
        "btn-register": "إنشاء حساب",
        "switch-login": "لديك حساب بالفعل؟ تسجيل الدخول",
        "switch-register": "إنشاء حساب جديد",
        "btn-login": "تسجيل الدخول",
        "forgot-password": "نسيت كلمة المرور؟",
        "switch-register-producer": "كن منتجًا",
        "switch-register-delivery": "كن سائق توصيل",
        "switch-register-logistics": "حساب لوجستيك",
        "switch-register-warehouse": "حساب مخزني",
        "email-pro-placeholder": "بريد إلكتروني مهني",
        "photo-label": "إضافة صورة",
        "producer-name-placeholder": "اسم المزرعة",
        "phone-placeholder": "الهاتف",
        "password-error": "كلمتا المرور غير متطابقتين!",
        "sidebar-orders": "طلباتي",
        "sales-subtitle": "تتبع أداءك وأدر مبيعاتك.",
        "placeholder-product-name": "مثال: اسم منتجك المحلي",
        "placeholder-qty": "مثال: 50كغ أو لتر",
        "placeholder-essential": "مثال: خاصية تقنية (النقاء، المصدر...)",
        "placeholder-desc": "احك كيف يُصنع هذا المنتج، أصله وفوائده...",
        "btn-preview": "معاينة",
        "btn-cancel": "إلغاء",
        "btn-publish": "إضافة المنتج"
    }
};


/**
 * Update language across the page
 */
function updateLanguage(lang) {
    if (!lang) lang = localStorage.getItem('preferred-lang') || 'fr';
    if (!translations[lang]) lang = 'fr';

    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.lang = 'ar';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.lang = lang;
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'search')) {
                el.placeholder = translations[lang][key];
            } else {
                const icon = el.querySelector('i');
                if (icon) {
                    let foundText = false;
                    el.childNodes.forEach(node => {
                        if (node.nodeType === Node.TEXT_NODE) {
                            node.textContent = translations[lang][key];
                            foundText = true;
                        }
                    });
                    if (!foundText) {
                        el.appendChild(document.createTextNode(translations[lang][key]));
                    }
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

/**
 * Render dynamic sidebar based on user role
 * Ensures consistency across all pages.
 */
function renderRoleBasedNavigation() {
    console.log("NutriScope: Rendering sidebar...");
    const sidebarUl = document.getElementById('main-nav-menu');
    if (!sidebarUl) {
        console.warn("NutriScope: Sidebar container 'main-nav-menu' not found.");
        return; 
    }

    // Force clear for reliable re-rendering
    sidebarUl.innerHTML = '';

    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    // Check multiple fallback sources for role detection
    const externalRole = localStorage.getItem('role');
    const userRoleKey = localStorage.getItem('userRole');
    const userTypeKey = localStorage.getItem('userType');
    
    const role = (user?.type || userRoleKey || userTypeKey || externalRole || 'guest').toLowerCase();
    
    console.log("NutriScope: Detected Role ->", role);

    const lang = localStorage.getItem('preferred-lang') || 'fr';
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // Block 1: Main Dynamic Navigation
    let primaryItems = [
        { href: 'index.html', icon: 'fa-house', label: 'nav-home', fallback: 'Accueil' },
        { href: 'shop.html', icon: 'fa-store', label: 'sidebar-store', fallback: 'Boutique' }
    ];

    if (role && role !== 'guest') {
        if (role === 'client') {
            primaryItems.push(
                { href: 'cart.html', icon: 'fa-basket-shopping', label: 'sidebar-cart', fallback: 'Panier' },
                { href: 'orders.html', icon: 'fa-box-archive', label: 'sidebar-orders', fallback: 'Mes commandes' },
                { href: 'tracking.html', icon: 'fa-truck-fast', label: 'sidebar-tracking', fallback: 'Suivi' }
            );
        } else if (role === 'producer') {
            primaryItems.push(
                { href: 'add-product.html', icon: 'fa-circle-plus', label: 'sidebar-add', fallback: 'Ajouter Produit' },
                { href: 'my-products.html', icon: 'fa-boxes-stacked', label: 'sidebar-products', fallback: 'Mes produits' },
                { href: 'sales.html', icon: 'fa-money-bill-trend-up', label: 'sidebar-sales', fallback: 'Mes ventes' }
            );
        } else if (role === 'delivery') {
            primaryItems.push(
                { href: 'deliveries.html', icon: 'fa-dolly', label: 'sidebar-deliveries', fallback: 'Livraisons' }
            );
        } else if (role === 'logistics') {
            primaryItems.push(
                { href: 'logistics.html', icon: 'fa-network-wired', label: 'sidebar-logistics', fallback: 'Centre Logistique' }
            );
        }
    }

    // Block 2: Account (Fixed)
    const secondaryItems = [
        { href: 'account.html', icon: 'fa-user-circle', label: 'nav-account', fallback: 'Mon Compte', class: 'login-btn' }
    ];

    // Build Block 1
    if (sidebarUl) {
        sidebarUl.innerHTML = '';
        primaryItems.forEach(item => {
            const isActive = currentPath === item.href;
            const li = document.createElement('li');
            if (isActive) li.className = 'active';
            const a = document.createElement('a');
            a.href = item.href;
            if (item.class) a.className = item.class;
            a.innerHTML = `<i class="fa-solid ${item.icon}"></i> <span data-i18n="${item.label}">${item.fallback}</span>`;
            li.appendChild(a);
            sidebarUl.appendChild(li);
        });
    }

    // Build Block 2
    const secondaryUl = document.getElementById('secondary-nav-menu');
    if (secondaryUl) {
        secondaryUl.innerHTML = '';
        secondaryItems.forEach(item => {
            const isActive = currentPath === item.href;
            const li = document.createElement('li');
            if (isActive) li.className = 'active';
            const a = document.createElement('a');
            a.href = item.href;
            if (item.class) a.className = item.class;
            a.innerHTML = `<i class="fa-solid ${item.icon}"></i> <span data-i18n="${item.label}">${item.fallback}</span>`;
            li.appendChild(a);
            secondaryUl.appendChild(li);
        });
    }

    // --- Header Synchronization ---
    const topCartBtn = document.querySelector('.top-nav .cart-btn');
    if (topCartBtn) {
        // Only clients can see the cart in the top nav
        if (role === 'client') {
            topCartBtn.parentElement.style.display = 'block';
        } else {
            topCartBtn.parentElement.style.display = 'none';
        }
    }
    
    updateLanguage(lang);
}

/**
 * Initialize all page features
 */
function initNutriScope() {
    // --- Cart setup ---
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartCountElement = document.querySelector('.cart-count');
    
    const updateCartCount = () => {
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    };
    updateCartCount();

    // --- Profile Badge ---
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const topNavList = document.querySelector('.top-nav ul');
    if (user && topNavList) {
        const name = user?.name || 'User';
        const nameParts = name.split(' ');
        let initials = (nameParts.length >= 2) ? (nameParts[0][0] + nameParts[1][0]) : name.substring(0, 2);
        initials = initials.toUpperCase();

        const profileLi = document.createElement('li');
        profileLi.className = 'nav-user-profile';
        profileLi.innerHTML = `
            <div class="user-badge-container">
                <div class="user-initials-circle">${initials}</div>
                <i class="fa-solid fa-circle-user profile-icon-overlay"></i>
            </div>
            <div class="user-dropdown">
                <span class="user-welcome">Bonjour, ${name.split(' ')[0]}</span>
                <hr>
                <a href="account.html"><i class="fa-solid fa-user-gear"></i> <span data-i18n="nav-account">Mon Compte</span></a>
                <hr>
                <a href="#" id="logoutBtn" style="color: #e74c3c;"><i class="fa-solid fa-right-from-bracket"></i> <span data-i18n="logout-text">Déconnexion</span></a>
            </div>
        `;
        topNavList.appendChild(profileLi);
        
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            // Clear all user-related data
            localStorage.removeItem('currentUser');
            localStorage.removeItem('role');
            localStorage.removeItem('userRole');
            localStorage.removeItem('userType');
            
            // Redirect to home page instead of just reloading
            // This forces a full clean state on a public page
            window.location.href = 'index.html';
        });
    }

    // --- Global Notifications & Functions ---
    window.showNotification = function (message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> <span>${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    };

    window.addToCart = function (name, price, image, producerEmail = 'admin@nutriscope.dz') {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) existingItem.quantity += 1;
        else cart.push({ name, price: parseFloat(price), image, quantity: 1, producerEmail });
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        window.showNotification(`${name} ajouté au panier !`);
    };

    // --- Global Click Router for Add to Cart ---
    document.addEventListener('click', function (e) {
        const button = e.target.closest('.add-to-cart');
        if (button) {
            e.preventDefault();

            // Security check: Only clients can add to cart
            const role = localStorage.getItem('userRole') || 'guest';
            if (role !== 'client') {
                window.showNotification("Veuillez vous connecter en tant que client pour faire des achats.", "info");
                setTimeout(() => {
                    window.location.href = 'account.html';
                }, 1500);
                return;
            }

            const productName = button.getAttribute('data-name') || 'Produit';
            const productPrice = button.getAttribute('data-price') || 0;
            const productImage = button.getAttribute('data-image') || 'placeholder.jpg';
            const producerEmail = button.getAttribute('data-producer') || 'admin@nutriscope.dz';
            window.addToCart(productName, productPrice, productImage, producerEmail);
        }
    });

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const newLang = btn.getAttribute('data-lang');
            const currentLang = localStorage.getItem('preferred-lang') || 'fr';
            if (newLang !== currentLang) {
                localStorage.setItem('preferred-lang', newLang);
                window.location.reload();
            }
        });
    });

    // --- Dynamic Homepage Rendering ---
    window.renderRecommendedProducts = function() {
        const container = document.getElementById('recommended-grid');
        if (!container) return;

        console.log("NutriScope: Rendering Recommended Products...");
        
        // 1. Get Synchronized Default Products
        const defaultHomeProducts = [
            { id: 1, cat: 'artisanal', name: 'Miel de Harmel – عسل الحرمل', price: 1300, img: 'assets/images/miel_harmel.png', seller_name: 'La Miellée' },
            { id: 2, cat: 'artisanal', name: 'Miel de Thym - عسل الزعتر', price: 1800, img: 'assets/images/miel_thym.png', seller_name: 'La Miellée' },
            { id: 11, cat: 'artisanal', name: 'Huile d\'Olive de Kabylie', price: 1400, img: 'assets/images/huile_olive_kabylie.png', seller_name: 'Massinissa Tizi' },
            { id: 30, cat: 'primary', name: 'Dattes Deglet Nour de Tolga', price: 850, img: 'assets/images/dattes_deglet_nour.png', seller_name: 'Palmeraie Biskra' }
        ];

        // 2. Add New User Products (up to 2)
        const userProducts = JSON.parse(localStorage.getItem('userProducts') || '[]');
        const latestUserProducts = userProducts.slice(0, 2);
        
        const allHomeProducts = [...latestUserProducts, ...defaultHomeProducts].slice(0, 6); // Top 6

        const lang = localStorage.getItem('preferred-lang') || 'fr';

        container.innerHTML = allHomeProducts.map(p => `
            <div class="product-card" style="animation: fadeInUp 0.6s ease-out forwards;">
                <a href="product-details.html?id=${p.id}" style="text-decoration: none;">
                    <div class="card-img" style="background-image: url('${p.img}'); background-size: cover; background-position: center; background-color: #fff;">
                        <span class="stock">${lang === 'fr' ? 'En stock' : 'In stock'}</span>
                    </div>
                </a>
                <div class="card-content">
                    <span class="category">${p.cat.toUpperCase()}</span>
                    <h4><a href="product-details.html?id=${p.id}" style="color: inherit; text-decoration: none;">${p.name_fr || p.name}</a></h4>
                    <div class="price-action">
                        <span class="price">${p.price.toLocaleString()} <small>DZD</small></span>
                        <button class="add-to-cart" data-name="${p.name}" data-price="${p.price}" data-image="${p.img}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                    <div class="seller-info">
                        <div class="seller-avatar" style="background-image: url('${p.seller_img || 'https://images.unsplash.com/photo-1484156818144-ad2774569346?auto=format&fit=crop&q=80&w=100'}')"></div>
                        <span class="seller-name">${p.seller_name || (lang === 'fr' ? 'Producteur local' : 'Local Producer')}</span>
                    </div>
                </div>
            </div>
        `).join('');
    };

    // --- Dynamic Rendering ---
    renderRoleBasedNavigation();
    renderRecommendedProducts();
    updateLanguage();
}

/**
 * Standard Safest Initialization
 */
document.addEventListener('DOMContentLoaded', initNutriScope);
