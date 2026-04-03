document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    // Ajout dynamique de traductions pour cette page si elles n'existent pas dans script.js
    const localTranslations = {
        fr: {
            "contact-title": "Service Client",
            "contact-subtitle": "Notre équipe est à votre disposition pour toute question concernant nos produits naturels, votre commande ou votre compte NutriScope.",
            "form-title": "Envoyez-nous un message",
            "form-firstname": "Prénom",
            "form-lastname": "Nom",
            "form-email": "Adresse Email",
            "form-subject": "Sujet",
            "form-message": "Votre message...",
            "form-submit": "Envoyer"
        },
        en: {
            "contact-title": "Customer Service",
            "contact-subtitle": "Our team is here to help you with any questions about our natural products, your order, or your NutriScope account.",
            "form-title": "Send us a message",
            "form-firstname": "First Name",
            "form-lastname": "Last Name",
            "form-email": "Email Address",
            "form-subject": "Subject",
            "form-message": "Your message...",
            "form-submit": "Send"
        }
    };

    // Appliquer les traductions locales
    function applyLocalTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (localTranslations[lang] && localTranslations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = localTranslations[lang][key];
                } else {
                    el.textContent = localTranslations[lang][key];
                }
            }
        });
    }

    applyLocalTranslations(currentLang);

    // Écouter les changements de langue
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const l = btn.getAttribute('data-lang');
            setTimeout(() => applyLocalTranslations(l), 50); // Attendre que script.js fasse son travail
        });
    });
});
