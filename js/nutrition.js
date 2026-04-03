document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';

    const localTranslations = {
        fr: {
            "nutri-hero-title": "La Science au Service de la Nature",
            "nutri-hero-sub": "Découvrez la composition exceptionnelle de nos produits. Une analyse détaillée des macronutriments, vitamines, et antioxydants qui font du miel et de l'huile d'olive de véritables super-aliments.",
            "nutri-honey-title": "Profil du Miel Pur",
            "nutri-honey-desc": "Le miel brut n'est pas qu'un simple sucre naturel, c'est un cocktail complexe de nutriments essentiels et d'enzymes vivantes directement issues des fleurs.",
            "nutri-h-val1-T": "Énergie Saine (Fructose & Glucose)",
            "nutri-h-val1-D": "Fournit une énergie à digestion rapide pour le corps et le cerveau, sans les pics glycémiques des sucres raffinés.",
            "nutri-h-val2-T": "Antioxydants (Flavonoïdes)",
            "nutri-h-val2-D": "Aide à réduire le stress oxydatif et protège les cellules contre le vieillissement prématuré.",
            "nutri-h-val3-T": "Vitamines & Oligo-éléments",
            "nutri-h-val3-D": "Trace de Vitamines B, Zinc, Fer et Magnésium, vitaux pour le métabolisme.",
            "nutri-oil-title": "Profil de l'Huile d'Olive",
            "nutri-oil-desc": "L'huile d'olive extra vierge pressée à froid est le pilier du régime méditerranéen, reconnue mondialement pour ses graisses saines et ses propriétés uniques.",
            "nutri-o-val1-T": "Acides Gras Monoinsaturés (Oméga-9)",
            "nutri-o-val1-D": "Soutient activement la santé cardiovasculaire en réduisant le mauvais cholestérol.",
            "nutri-o-val2-T": "Polyphénols (Oleocanthal)",
            "nutri-o-val2-D": "Puissant agent anti-inflammatoire naturel, protégeant le corps contre l'inflammation chronique.",
            "nutri-o-val3-T": "Vitamine E & Vitamine K",
            "nutri-o-val3-D": "Excellente pour la santé de la peau et essentielle pour la coagulation sanguine et la santé osseuse."
        },
        en: {
            "nutri-hero-title": "Science at the Service of Nature",
            "nutri-hero-sub": "Discover the exceptional composition of our products. A detailed analysis of macronutrients, vitamins, and antioxidants that make honey and olive oil true superfoods.",
            "nutri-honey-title": "Pure Honey Profile",
            "nutri-honey-desc": "Raw honey is not just a simple natural sugar, it is a complex cocktail of essential nutrients and living enzymes straight from the flowers.",
            "nutri-h-val1-T": "Healthy Energy (Fructose & Glucose)",
            "nutri-h-val1-D": "Provides fast-digesting energy for the body and brain, without the glycemic spikes of refined sugars.",
            "nutri-h-val2-T": "Antioxidants (Flavonoids)",
            "nutri-h-val2-D": "Helps reduce oxidative stress and protects cells against premature aging.",
            "nutri-h-val3-T": "Vitamines & Trace Elements",
            "nutri-h-val3-D": "Traces of B Vitamins, Zinc, Iron, and Magnesium, vital for metabolism.",
            "nutri-oil-title": "Olive Oil Profile",
            "nutri-oil-desc": "Cold-pressed extra virgin olive oil is the pillar of the Mediterranean diet, recognized worldwide for its healthy fats and unique properties.",
            "nutri-o-val1-T": "Monounsaturated Fatty Acids (Omega-9)",
            "nutri-o-val1-D": "Actively supports cardiovascular health by reducing bad cholesterol.",
            "nutri-o-val2-T": "Polyphenols (Oleocanthal)",
            "nutri-o-val2-D": "Powerful natural anti-inflammatory agent, protecting the body against chronic inflammation.",
            "nutri-o-val3-T": "Vitamin E & Vitamin K",
            "nutri-o-val3-D": "Excellent for skin health and essential for blood clotting and bone health."
        }
    };

    function applyLocalTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (localTranslations[lang] && localTranslations[lang][key]) {
                el.textContent = localTranslations[lang][key];
            }
        });
    }

    applyLocalTranslations(currentLang);

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const l = btn.getAttribute('data-lang');
            setTimeout(() => applyLocalTranslations(l), 50);
        });
    });
});
