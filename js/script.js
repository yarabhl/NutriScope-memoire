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
        "sidebar-notifications": "Notifications",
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
        "role-warehouse-desc": "Pour gérer le stock et le stockage des produits.",
        "role-agent-title": "Agent de Paiement",
        "role-agent-desc": "Pour gérer les encaissements et la redistribution des gains.",
        "role-btn-common": "Accéder",
        "sidebar-wh-orders": "Préparer Commandes",
        "wh-orders-title": "Préparer les Commandes",
        "wh-orders-desc": "Commandes envoyées par la logistique — Annaba",
        "wh-todo": "À préparer",
        "wh-doing": "En préparation",
        "wh-done": "Prêtes",
        "sidebar-logistics-dash": "Dashboard",
        "sidebar-logistics-ord": "Commandes",
        "sidebar-logistics-del": "Livraisons",
        "sidebar-logistics-dri": "Livreurs",
        "logi-dash-title": "Centre de Commandement Logistique",
        "logi-dash-desc": "Suivi global, statistiques et coordination des flux en temps réel sur Annaba.",
        "logi-ord-title": "Gestion des Commandes",
        "logi-ord-desc": "Validation des paniers, vérification des stocks et suivi des préparations.",
        "logi-del-title": "Suivi des Livraisons",
        "logi-del-desc": "Annaba — Suivi en temps réel des tournées et des livreurs actifs.",
        "logi-dri-title": "Gestion des Livreurs",
        "logi-dri-desc": "Affectation des livreurs, disponibilité et suivi sur le terrain.",
        "logi-total-orders": "Total commandes",
        "logi-pending": "En attente",
        "logi-active": "En cours",
        "logi-delivered": "Livrées",
        "logi-tab-dash": "Résumé Global",
        "logi-tab-map": "Carte Rapide",
        "logi-recent-orders": "Commandes Récentes",
        "logi-success-rate": "Taux de réussite",
        "logi-issues": "Problèmes",
        "logi-driver-load": "Charge des Livreurs",
        "logi-th-client": "Client",
        "logi-th-status": "Statut",
        "logi-th-date": "Date",
        "logi-th-action": "Action",
        "logi-btn-detail": "Détail",
        "logi-no-recent": "Aucune commande récente.",
        "logi-no-active": "Aucune livraison active",
        "logi-active-deliveries": "livraison(s) active(s)",
        "logi-recent-activity": "Activité Récente",
        "logi-no-activity": "Aucune activité aujourd'hui.",
        "logi-loading": "Chargement...",
        "pipe-confirmed": "Confirmée",
        "pipe-stock": "Vérif. Stock",
        "pipe-prep": "Préparation",
        "pipe-ready": "Prête",
        "pipe-delivery": "En livraison",
        "pipe-delivered": "Livrée",
        "filter-status": "Statut",
        "filter-all-steps": "Toutes les étapes",
        "opt-pending": "🟡 Confirmées",
        "opt-preparing": "🏭 En préparation",
        "opt-ready": "📦 Prêtes",
        "opt-processing": "🚚 En livraison",
        "opt-delivered": "✅ Livrées",
        "filter-search": "Recherche",
        "search-client-id": "Client ou ID...",
        "active-orders": "Commandes actives",
        "btn-refresh": "Actualiser",
        "th-ref": "Réf.",
        "th-articles": "Articles",
        "th-stock": "Stock",
        "th-stock": "Stock",
        "th-actions": "Actions",
        "logi-stat-preparing": "→ Magasinier",
        "logi-stat-packing": "Chez Magasinier",
        "logi-stat-ready": "Prête ✓",
        "logi-btn-send": "Envoyer au Magasinier",
        "logi-wait-mag": "En attente du magasinier…",
        "logi-prep-prog": "Préparation en cours…",
        "logi-btn-assign": "Assigner Livreur",
        "logi-stock-empty": "Stock vide",
        "logi-stock-low": "Alerte : stock faible sur certains articles",
        "logi-items": "article(s)",
        "logi-no-orders": "Aucune commande trouvée.",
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
        "switch-register-agent": "Compte Agent de Paiement",
        "sidebar-agent-dash": "Tableau de Bord Agent",
        "sidebar-agent-pay": "Collecte",
        "sidebar-agent-dist": "Répartition",
        "sidebar-agent-hist": "Historique",
        "agent-dash-title": "Tableau de Bord Agent",
        "agent-dash-desc": "Suivi des collectes et coordination des paiements.",
        "agent-stat-received": "Reçu aujourd'hui",
        "agent-stat-paid": "Commandes payées",
        "agent-stat-pending": "Paiements en attente",
        "agent-th-amount": "Montant",
        "agent-btn-confirm": "Confirmer Réception",
        "agent-btn-validate": "Valider Répartition",
        "agent-actor": "Acteur",
        "agent-producer": "Producteur",
        "agent-driver": "Chauffeur",
        "agent-logistics": "Logistique",
        "agent-no-payments": "Aucun paiement à collecter.",
        "agent-no-history": "Aucune transaction enregistrée.",
        "agent-success-confirm": "Paiement confirmé !",
        "agent-success-dist": "Répartition validée !",
        "agent-collect-title": "Paiements à Collecter",
        "agent-collect-desc": "Enregistrez les paiements reçus par les chauffeurs.",
        "agent-dist-title": "Répartition des Gains",
        "agent-dist-desc": "Validez la distribution de l'argent à tous les acteurs.",
        "agent-hist-title": "Historique des Transactions",
        "agent-hist-desc": "Toutes les opérations financières passées.",
        "email-pro-placeholder": "Email professionnel",
        "photo-label": "Ajouter une photo",
        "producer-name-placeholder": "Nom de l'exploitation",
        "phone-placeholder": "Téléphone",
        "password-error": "Les mots de passe ne correspondent pas !",
        "sales-subtitle": "Suivez vos performances et gérez vos ventes.",
        "placeholder-product-name": "Ex: Nom de votre produit local",
        "placeholder-qty": "Ex: 50Kg ou litre",
        "placeholder-essential": "Ex: Caractéristique technique (Pureté, Origine...)",
        "placeholder-desc": "Racontez comment ce produit est fabriqué, son origine et ses bienfaits...",
        "btn-preview": "Aperçu",
        "btn-cancel": "Annuler",
        "btn-publish": "Ajouter le Produit",
        "add-product-subtitle": "Ajoutez facilement vos produits locaux et naturels.",
        "wh-search-placeholder": "Nom du client ou #ID...",
        "wh-filter-all": "Tout",
        "wh-filter-waiting": "En attente",
        "wh-filter-prep": "Préparation",
        "wh-filter-ready": "Prêtes",
        "wh-details-title": "Détails commande",
        "wh-empty-title": "Sélectionnez une commande",
        "wh-empty-desc": "Cliquez sur une carte à gauche pour afficher les détails.",
        "wh-label-client": "Client",
        "wh-label-phone": "Téléphone",
        "wh-label-address": "Adresse",
        "wh-label-payment": "Paiement",
        "wh-label-cod": "À la livraison",
        "wh-items-header": "Produits commandés",
        "wh-status-change": "Changer le statut de la commande :",
        "wh-status-waiting": "En attente",
        "wh-status-packing": "En préparation",
        "wh-status-ready": "Prête pour livraison",
        "wh-status-shipped": "En livraison",
        "wh-btn-start": "Commencer préparation",
        "wh-btn-ready": "Commande prête",
        "wh-btn-shipped": "Colis remis",
        "wh-card-order": "Commande",
        "wh-card-client": "Client",
        "wh-card-products": "produits",
        "sidebar-certs": "Demandes Certificats"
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
        "sidebar-notifications": "Notifications",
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
        "role-warehouse-title": "Warehouse Manager",
        "role-warehouse-desc": "To manage stocks and product storage.",
        "role-agent-title": "Payment Agent",
        "role-agent-desc": "To manage collections and earnings redistribution.",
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
        "btn-publish": "Add Product",
        "add-product-subtitle": "Easily add your local and natural products.",
        "sidebar-wh-orders": "Prepare Orders",
        "wh-orders-title": "Prepare Orders",
        "wh-orders-desc": "Orders sent by logistics — Annaba",
        "wh-todo": "To Prepare",
        "wh-doing": "Preparing",
        "wh-done": "Ready",
        "sidebar-logistics-dash": "Dashboard",
        "sidebar-logistics-ord": "Orders",
        "sidebar-logistics-del": "Deliveries",
        "sidebar-logistics-dri": "Drivers",
        "logi-dash-title": "Logistics Command Center",
        "logi-dash-desc": "Global tracking, statistics, and real-time flow coordination in Annaba.",
        "logi-ord-title": "Order Management",
        "logi-ord-desc": "Cart validation, stock verification, and preparation tracking.",
        "logi-del-title": "Delivery Tracking",
        "logi-del-desc": "Annaba — Real-time tracking of routes and active drivers.",
        "logi-dri-title": "Driver Management",
        "logi-dri-desc": "Driver assignment, availability, and field tracking.",
        "logi-total-orders": "Total Orders",
        "logi-pending": "Pending",
        "logi-active": "Active",
        "logi-delivered": "Delivered",
        "logi-tab-dash": "Global Summary",
        "logi-tab-map": "Quick Map",
        "logi-recent-orders": "Recent Orders",
        "logi-success-rate": "Success Rate",
        "logi-issues": "Issues",
        "logi-driver-load": "Driver Load",
        "logi-th-client": "Customer",
        "logi-th-status": "Status",
        "logi-th-date": "Date",
        "logi-th-action": "Action",
        "logi-btn-detail": "Details",
        "logi-no-recent": "No recent orders.",
        "logi-no-active": "No active deliveries",
        "logi-active-deliveries": "active delivery(ies)",
        "logi-recent-activity": "Recent Activity",
        "logi-no-activity": "No activity today.",
        "logi-loading": "Loading...",
        "pipe-confirmed": "Confirmed",
        "pipe-stock": "Stock Check",
        "pipe-prep": "Preparation",
        "pipe-ready": "Ready",
        "pipe-delivery": "In Delivery",
        "pipe-delivered": "Delivered",
        "filter-status": "Status",
        "filter-all-steps": "All steps",
        "opt-pending": "🟡 Confirmed",
        "opt-preparing": "🏭 Preparing",
        "opt-ready": "📦 Ready",
        "opt-processing": "🚚 In Delivery",
        "opt-delivered": "✅ Delivered",
        "filter-search": "Search",
        "search-client-id": "Client or ID...",
        "active-orders": "Active orders",
        "btn-refresh": "Refresh",
        "th-ref": "Ref.",
        "th-articles": "Items",
        "th-stock": "Stock",
        "th-stock": "Stock",
        "th-actions": "Actions",
        "logi-stat-preparing": "→ Warehouse",
        "logi-stat-packing": "At Warehouse",
        "logi-stat-ready": "Ready ✓",
        "logi-btn-send": "Send to Warehouse",
        "logi-wait-mag": "Waiting for warehouse…",
        "logi-prep-prog": "Preparation in progress…",
        "logi-btn-assign": "Assign Driver",
        "logi-stock-empty": "Out of stock",
        "logi-stock-low": "Warning: low stock on some items",
        "logi-items": "item(s)",
        "logi-no-orders": "No orders found.",
        "switch-register-agent": "Payment Agent Account",
        "sidebar-agent-dash": "Agent Dashboard",
        "sidebar-agent-pay": "Collection",
        "sidebar-agent-dist": "Distribution",
        "sidebar-agent-hist": "History",
        "agent-dash-title": "Agent Dashboard",
        "agent-dash-desc": "Track collections and payment coordination.",
        "agent-stat-received": "Received today",
        "agent-stat-paid": "Paid orders",
        "agent-stat-pending": "Pending payments",
        "agent-th-amount": "Amount",
        "agent-btn-confirm": "Confirm Receipt",
        "agent-btn-validate": "Validate Distribution",
        "agent-actor": "Actor",
        "agent-producer": "Producer",
        "agent-driver": "Driver",
        "agent-logistics": "Logistics",
        "agent-no-payments": "No payments to collect.",
        "agent-no-history": "No transactions recorded.",
        "agent-success-confirm": "Payment confirmed!",
        "agent-success-dist": "Distribution validated!",
        "agent-collect-title": "Payments to Collect",
        "agent-collect-desc": "Record payments received by drivers.",
        "agent-dist-title": "Gain Distribution",
        "agent-dist-desc": "Validate money distribution to all actors.",
        "agent-hist-title": "Transaction History",
        "agent-hist-desc": "All past financial operations.",
        "wh-search-placeholder": "Customer name or #ID...",
        "wh-filter-all": "All",
        "wh-filter-waiting": "Waiting",
        "wh-filter-prep": "Preparation",
        "wh-filter-ready": "Ready",
        "wh-details-title": "Order Details",
        "wh-empty-title": "Select an Order",
        "wh-empty-desc": "Click on a card on the left to display details.",
        "wh-label-client": "Customer",
        "wh-label-phone": "Phone",
        "wh-label-address": "Address",
        "wh-label-payment": "Payment",
        "wh-label-cod": "On delivery",
        "wh-items-header": "Ordered Products",
        "wh-status-change": "Change order status:",
        "wh-status-waiting": "Waiting",
        "wh-status-packing": "Preparing",
        "wh-status-ready": "Ready for delivery",
        "wh-status-shipped": "In delivery",
        "wh-btn-start": "Start preparation",
        "wh-btn-ready": "Order ready",
        "wh-btn-shipped": "Parcel handed over",
        "wh-card-order": "Order",
        "wh-card-client": "Customer",
        "wh-card-products": "products",
        "sidebar-certs": "Certificate Requests"
    }
};


/**
 * Update language across the page
 */
function updateLanguage(lang) {
    if (!lang) lang = localStorage.getItem('preferred-lang') || 'fr';
    if (!translations[lang]) lang = 'fr';

    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.lang = lang;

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
 * Render dynamic sidebar - Now fixed and identical across all pages/roles.
 * Ensures 'Mon Compte' and 'Notifications' never disappear.
 */
function renderRoleBasedNavigation() {
    console.log("NutriScope: Rendering global sidebar...");
    const sidebarUl = document.getElementById('main-nav-menu');
    const secondaryUl = document.getElementById('secondary-nav-menu');
    const separatorDiv = document.querySelector('.nav-separator');

    if (!sidebarUl) {
        console.warn("NutriScope: Main sidebar container not found.");
        return; 
    }

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const role = (user?.type || localStorage.getItem('role') || 'guest').toLowerCase();

    // Fixed order - Base items for everyone
    const menuStructure = [
        { href: 'index.html', icon: 'fa-house', label: 'nav-home', fallback: 'Accueil' },
        { href: 'shop.html', icon: 'fa-store', label: 'sidebar-store', fallback: 'Boutique' }
    ];

    // Driver Items - MOVE TO TOP
    if (role === 'delivery') {
        menuStructure.push(
            { href: 'deliveries.html?tab=available', icon: 'fa-inbox', label: 'sidebar-deliveries-available', fallback: 'Livraisons dispo' },
            { href: 'deliveries.html?tab=active', icon: 'fa-truck-fast', label: 'sidebar-deliveries-active', fallback: 'Livraisons en cours' }
        );
    }

    // Add tracking and orders only for logged-in clients
    if (role === 'client') {
        menuStructure.push(
            { href: 'orders.html', icon: 'fa-box-archive', label: 'sidebar-orders', fallback: 'Mes commandes' },
            { href: 'tracking.html', icon: 'fa-truck-fast', label: 'sidebar-tracking', fallback: 'Suivi livraison' }
        );
    }

    // Producer Items
    if (role === 'producer') {
        menuStructure.push(
            { href: 'my-products.html', icon: 'fa-boxes-stacked', label: 'sidebar-products', fallback: 'Mes Produits' },
            { href: 'add-product.html', icon: 'fa-plus-circle', label: 'sidebar-add-product', fallback: 'Mettre en vente' },
            { href: 'producer-certificates.html', icon: 'fa-certificate', label: 'sidebar-certs', fallback: 'Demandes Certificats' },
            { href: 'sales.html', icon: 'fa-chart-line', label: 'sidebar-sales', fallback: 'Mes Ventes' }
        );
    }

    // Logistics Items
    if (role === 'logistics') {
        menuStructure.push(
            { href: 'logistics.html',          icon: 'fa-chart-line',         label: 'sidebar-logistics-dash',  fallback: 'Dashboard' },
            { href: 'logistics-orders.html',   icon: 'fa-clipboard-list',      label: 'sidebar-logistics-ord',   fallback: 'Commandes' },
            { href: 'logistics-delivery.html', icon: 'fa-map-location-dot',   label: 'sidebar-logistics-del',   fallback: 'Livraisons' },
            { href: 'logistics-drivers.html',  icon: 'fa-users-gear',         label: 'sidebar-logistics-dri',   fallback: 'Livreurs' },
            { href: 'warehouse.html',          icon: 'fa-warehouse',          label: 'sidebar-warehouse',       fallback: 'Gestion Stock' }
        );
    }

    // Warehouse Items
    if (role === 'warehouse') {
        menuStructure.push(
            { href: 'warehouse-orders.html', icon: 'fa-boxes-stacked', label: 'sidebar-wh-orders', fallback: 'Préparer Commandes' },
            { href: 'warehouse.html',          icon: 'fa-warehouse',          label: 'sidebar-warehouse',       fallback: 'Gestion Stock' }
        );
    }

    // Agent Items
    if (role === 'agent') {
        menuStructure.push(
            { href: 'agent-dashboard.html', icon: 'fa-chart-pie', label: 'sidebar-agent-dash', fallback: 'Dashboard Agent' }
        );
    }

    menuStructure.push({ type: 'separator' });

    // Add notifications for clients and producers
    if (role === 'client' || role === 'producer') {
        menuStructure.push(
            { href: 'notifications.html', icon: 'fa-bell', label: 'sidebar-notifications', fallback: 'Notifications' }
        );
    }

    // Account link for everyone
    menuStructure.push(
        { href: 'account.html', icon: 'fa-user-circle', label: 'nav-account', fallback: 'Mon Compte' }
    );

    sidebarUl.innerHTML = '';

    menuStructure.forEach(item => {
        if (item.type === 'separator') {
            const li = document.createElement('li');
            li.innerHTML = '<div class="nav-separator" style="margin: 15px 0;"></div>';
            sidebarUl.appendChild(li);
            return;
        }

        const isActive = currentPath === item.href;
        const li = document.createElement('li');
        if (isActive) li.classList.add('active');
        
        const a = document.createElement('a');
        a.href = item.href;
        a.setAttribute('data-i18n', item.label);
        a.innerHTML = `<i class="fa-solid ${item.icon}"></i> ${item.fallback}`;
        
        li.appendChild(a);
        sidebarUl.appendChild(li);
    });

    // Clean up original/redundant elements to avoid duplication and layout issues
    if (secondaryUl) secondaryUl.style.display = 'none';
    if (separatorDiv) separatorDiv.style.display = 'none';

    // Sync Header (Cart visibility still role-based as it's functional)
    const topCartBtn = document.querySelector('.top-nav .cart-btn');
    if (topCartBtn) {
        topCartBtn.parentElement.style.display = (role === 'client') ? 'block' : 'none';
    }
    
    updateLanguage();
}
// Make it globally available
window.renderRoleBasedNavigation = renderRoleBasedNavigation;


/**
 * Strict Session and Role validation against Django Backend (PostgreSQL)
 * Prevents simulated/mock connections or direct access bypasses.
 */
async function checkAuthAndAccess() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    const protectedPages = {
        'add-product.html': ['producer'],
        'my-products.html': ['producer'],
        'producer-certificates.html': ['producer'],
        'sales.html': ['producer'],
        'warehouse-orders.html': ['warehouse', 'logistics'],
        'warehouse.html': ['warehouse', 'logistics'],
        'logistics.html': ['logistics'],
        'logistics-orders.html': ['logistics'],
        'logistics-delivery.html': ['logistics'],
        'logistics-drivers.html': ['logistics'],
        'deliveries.html': ['delivery'],
        'agent-dashboard.html': ['agent'],
        'orders.html': ['client'],
        'tracking.html': ['client'],
        'notifications.html': ['client', 'producer']
    };

    if (protectedPages[currentPath]) {
        const allowedRoles = protectedPages[currentPath];
        const accessToken = localStorage.getItem('accessToken');
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const role = localStorage.getItem('userRole') || user?.type;

        // 1. Instant frontend validation: no token or incorrect role -> Redirect
        if (!accessToken || !role || !allowedRoles.includes(role.toLowerCase())) {
            console.warn("NutriScope Security: Accès refusé.");
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userRole');
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.location.href = 'account.html';
            return;
        }

        // 2. Strict backend token validation
        try {
            const response = await fetch('http://127.0.0.1:8080/api/auth/me/', {
                headers: {
                    'Authorization': 'Bearer ' + accessToken
                }
            });

            if (!response.ok) {
                console.warn("NutriScope Security: Session expirée.");
                localStorage.removeItem('currentUser');
                localStorage.removeItem('userRole');
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                window.location.href = 'account.html?session=expired';
            }
        } catch (error) {
            console.error("NutriScope Security: Serveur injoignable:", error);
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userRole');
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.location.href = 'account.html?server=offline';
        }
    }
}


/**
 * Initialize all page features
 */
function initNutriScope() {
    // --- Security check ---
    checkAuthAndAccess();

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

    window.addToCart = function (id, name, price, image, producerEmail = 'admin@nutriscope.dz') {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => (id && item.id === id) || item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
            if (id && !existingItem.id) existingItem.id = id;
        } else {
            cart.push({ id, name, price: parseFloat(price), image, quantity: 1, producerEmail });
        }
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

            const productIdRaw = button.getAttribute('data-id');
            const productId = productIdRaw ? (productIdRaw.startsWith('prod_') ? productIdRaw : parseInt(productIdRaw)) : null;
            const productName = button.getAttribute('data-name') || 'Produit';
            const productPrice = button.getAttribute('data-price') || 0;
            const productImage = button.getAttribute('data-image') || 'placeholder.jpg';
            const producerEmail = button.getAttribute('data-producer') || 'admin@nutriscope.dz';
            window.addToCart(productId, productName, productPrice, productImage, producerEmail);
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
    window.renderRecommendedProducts = async function() {
        const container = document.getElementById('recommended-grid');
        if (!container) return;

        console.log("NutriScope: Fetching Recommended Products from DB...");
        
        const defaultHomeProducts = [
            { id: 1, cat: 'artisanal', name: 'Miel de Harmel – عسل الحرمل', price: 1300, img: 'assets/images/miel_harmel.png', seller_name: 'La Miellée' },
            { id: 2, cat: 'artisanal', name: 'Miel de Thym - عسل الزعتر', price: 1800, img: 'assets/images/miel_thym.png', seller_name: 'La Miellée' },
            { id: 11, cat: 'artisanal', name: 'Huile d\'Olive de Kabylie', price: 1400, img: 'assets/images/huile_olive_kabylie.png', seller_name: 'Massinissa Tizi' },
            { id: 30, cat: 'primary', name: 'Dattes Deglet Nour de Tolga', price: 850, img: 'assets/images/dattes_deglet_nour.png', seller_name: 'Palmeraie Biskra' }
        ];

        let dbProducts = [];
        try {
            const res = await fetch('http://127.0.0.1:8080/api/products/');
            if (res.ok) {
                const data = await res.json();
                dbProducts = data.map(p => ({
                    id: p.id,
                    cat: p.category_details ? p.category_details.slug : 'naturel',
                    name: p.name_fr || p.name_en || p.name,
                    price: parseFloat(p.price),
                    img: p.image_url || 'assets/images/photo_miel_olive.png',
                    seller_name: p.producer_details ? (p.producer_details.producer_name || p.producer_details.email) : 'Producteur Local'
                }));
            }
        } catch (error) {
            console.error("Error fetching recommended products:", error);
        }

        const allHomeProducts = [...dbProducts, ...defaultHomeProducts].slice(0, 6); // Top 6
        const lang = localStorage.getItem('preferred-lang') || 'fr';

        container.innerHTML = allHomeProducts.map(p => `
            <div class="product-card" style="animation: fadeInUp 0.6s ease-out forwards;">
                <a href="product-details.html?id=${p.id}" style="text-decoration: none;">
                    <div class="card-img" style="background-image: url('${p.img}'); background-size: cover; background-position: center; background-color: #fff;">
                        <span class="stock">${lang === 'fr' ? 'En stock' : 'In stock'}</span>
                    </div>
                </a>
                <div class="card-content">
                    <span class="category">${(p.cat || 'naturel').toUpperCase()}</span>
                    <h4><a href="product-details.html?id=${p.id}" style="color: inherit; text-decoration: none;">${p.name}</a></h4>
                    <div class="price-action">
                        <span class="price">${p.price.toLocaleString()} <small>DZD</small></span>
                        <button class="add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-image="${p.img}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                    <div class="seller-info">
                        <div class="seller-avatar" style="background-image: url('https://images.unsplash.com/photo-1484156818144-ad2774569346?auto=format&fit=crop&q=80&w=100')"></div>
                        <span class="seller-name">${p.seller_name}</span>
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
