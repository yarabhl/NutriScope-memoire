document.addEventListener('DOMContentLoaded', () => {
    // Translations specifically for this page
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const pageTranslations = {
        fr: {
            "track-page-title": "Suivi de votre livraison",
            "track-page-desc": "Entrez votre numéro de commande pour connaître l'état de l'expédition de vos produits NutriScope.",
            "track-input-placeholder": "Ex: NS-12345678",
            "btn-track": "Suivre ma commande",
            "track-error-msg": "Numéro de commande introuvable. Veuillez vérifier et réessayer.",
            "track-order-label": "Commande N°",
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
            "track-update-2": "Commande soigneusement préparée et emballée avec nos produits naturels.",
            "track-update-3": "Commande enregistrée et paiement confirmé."
        },
        en: {
            "track-page-title": "Track Your Delivery",
            "track-page-desc": "Enter your order number to check the shipping status of your NutriScope products.",
            "track-input-placeholder": "E.g: NS-12345678",
            "btn-track": "Track Order",
            "track-error-msg": "Order number not found. Please check and try again.",
            "track-order-label": "Order No.",
            "track-status-transit": "In Transit",
            "step-confirmed-title": "Confirmed",
            "step-confirmed-desc": "Order accepted",
            "step-prep-title": "Preparation",
            "step-prep-desc": "Packaging in progress",
            "step-transit-title": "Shipped",
            "step-transit-desc": "On the way to you",
            "step-delivered-title": "Delivered",
            "step-delivered-desc": "Package received",
            "track-updates-title": "Latest Updates:",
            "track-update-1": "The package has left our distribution center in Algiers.",
            "track-update-2": "Order carefully prepared and packaged with our natural products.",
            "track-update-3": "Order registered and payment confirmed."
        }
    };

    // Fix the input placeholder issue based on language
    const updatePlaceholder = (lang) => {
        const input = document.getElementById('orderNumberInput');
        if (input) {
            input.placeholder = pageTranslations[lang]["track-input-placeholder"];
        }
    };

    function applyPageTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (pageTranslations[lang] && pageTranslations[lang][key]) {
                if (el.tagName === 'INPUT') {
                    el.placeholder = pageTranslations[lang][key];
                } else {
                    el.textContent = pageTranslations[lang][key];
                }
            }
        });
        updatePlaceholder(lang);
    }

    // Wait slightly for script.js to finish its standard translations, then apply page specifics
    setTimeout(() => {
        applyPageTranslations(currentLang);

        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const l = btn.getAttribute('data-lang');
                setTimeout(() => applyPageTranslations(l), 50); // Small delay to let script.js process first
            });
        });
    }, 100);

    // Real Tracking Logic
    window.trackOrder = async function () {
        const inputEl = document.getElementById('orderNumberInput');
        if (!inputEl) return;
        const input = inputEl.value.trim().toUpperCase();
        const errorMsg = document.getElementById('trackingError');
        const resultCard = document.getElementById('trackingResult');

        if (input === '') {
            if (errorMsg) errorMsg.style.display = 'block';
            if (resultCard) resultCard.style.display = 'none';
            return;
        }

        // Simulate processing speed
        const btn = document.querySelector('.tracking-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        btn.disabled = true;

        const orderId = input.replace(/\D/g, ''); // Extract numeric ID
        const token = localStorage.getItem('accessToken');

        if (!token) {
            btn.innerHTML = originalText;
            btn.disabled = false;
            alert("Veuillez vous connecter pour suivre votre commande.");
            window.location.href = 'account.html';
            return;
        }

        try {
            const response = await fetch(`http://127.0.0.1:8080/api/orders/${orderId}/`, {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });

            btn.innerHTML = originalText;
            btn.disabled = false;

            if (response.ok) {
                const foundOrder = await response.json();
                if (errorMsg) errorMsg.style.display = 'none';
                
                const resOrderNum = document.getElementById('resultOrderNumber');
                if (resOrderNum) resOrderNum.textContent = '#' + foundOrder.id;

                const statusMap = {
                    'pending': 1,
                    'paid': 1,
                    'failed_payment': 1,
                    'warehouse': 2,
                    'logistics': 2,
                    'delivery': 3,
                    'delivered': 4,
                    'cancelled': 0
                };
                const level = statusMap[foundOrder.status] || 1;

                updateStepper(level);

                if (resultCard) {
                    resultCard.style.display = 'block';
                }
            } else {
                if (errorMsg) errorMsg.style.display = 'block';
                if (resultCard) resultCard.style.display = 'none';
            }
        } catch (error) {
            console.error("Error tracking order:", error);
            btn.innerHTML = originalText;
            btn.disabled = false;
            if (errorMsg) errorMsg.style.display = 'block';
            if (resultCard) resultCard.style.display = 'none';
        }
    };

    function updateStepper(level) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const statusEl = document.getElementById('resultStatus');
        const progressEl = document.getElementById('stepperProgress');

        // Clear all
        for (let i = 1; i <= 4; i++) {
            const step = document.getElementById(`step${i}`);
            if (step) step.classList.remove('completed', 'active');
        }

        let statusText = '';

        if (level === 1) {
            const step1 = document.getElementById('step1');
            const step2 = document.getElementById('step2');
            if (step1) step1.classList.add('completed');
            if (step2) step2.classList.add('active');
            if (progressEl) progressEl.style.width = window.innerWidth <= 768 ? '25%' : '25%';
            statusText = lang === 'en' ? 'Preparation' : 'En préparation';
        } else if (level === 2) {
            const step1 = document.getElementById('step1');
            const step2 = document.getElementById('step2');
            const step3 = document.getElementById('step3');
            if (step1) step1.classList.add('completed');
            if (step2) step2.classList.add('completed');
            if (step3) step3.classList.add('active');
            if (progressEl) progressEl.style.width = window.innerWidth <= 768 ? '50%' : '50%';
            statusText = lang === 'en' ? 'In Transit' : 'En cours d\'acheminement';
        } else {
            for (let i = 1; i <= 4; i++) {
                const step = document.getElementById(`step${i}`);
                if (step) step.classList.add('completed');
            }
            if (progressEl) progressEl.style.width = '100%';
            statusText = lang === 'en' ? 'Delivered' : 'Colis Livré';
            if (statusEl) {
                statusEl.style.background = 'rgba(64, 192, 87, 0.2)';
                statusEl.style.color = '#2b8a3e';
            }
        }

        if (level < 3 && statusEl) {
            statusEl.style.background = 'rgba(163, 177, 138, 0.2)';
            statusEl.style.color = 'var(--primary)';
        }

        if (statusEl) statusEl.textContent = statusText;
    }

    // Auto-track if ID is in URL
    const urlParams = new URLSearchParams(window.location.search);
    const urlId = urlParams.get('id');
    if (urlId) {
        const inputEl = document.getElementById('orderNumberInput');
        if (inputEl) {
            inputEl.value = urlId;
            window.trackOrder();
        }
    }
});
