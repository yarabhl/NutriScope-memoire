document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';

    const localTranslations = {
        fr: {
            "about-title": "Notre Histoire",
            "about-subtitle": "De la terre à votre table, découvrez notre engagement envers la tradition, la pureté et la passion des produits authentiques d'Algérie.",
            "about-h1": "Une passion pour le terroir",
            "about-p1": "NutriScope est né d'une volonté simple : reconnecter les consommateurs avec la richesse du terroir algérien. Nous parcourons les régions pour découvrir de petits producteurs passionnés travaillant dans le respect des traditions anciennes.",
            "about-p2": "Qu'il s'agisse de l'huile d'olive vierge extra de Kabylie pressée à froid, ou des miels rares et précieux récoltés dans nos montagnes, chaque produit a été soigneusement sélectionné et testé pour garantir son authenticité.",
            "about-h2": "Au plus proche des producteurs",
            "about-p3": "Nous croyons fermement en un commerce équitable et direct. En éliminant les intermédiaires inutiles, nous permettons à nos agriculteurs et apiculteurs locaux d'être rémunérés à leur juste valeur tout en vous proposant des prix justes.",
            "about-p4": "Ce lien direct nous permet également de garantir une traçabilité totale : nous connaissons le visage, l'histoire et les techniques agricoles derrière chaque bouteille et chaque pot vendus sur NutriScope.",
            "values-title": "Nos Valeurs",
            "val-1-title": "100% Naturel",
            "val-1-desc": "Aucun additif, aucun conservateur. Seulement ce que la nature a de meilleur à offrir.",
            "val-2-title": "Soutien Local",
            "val-2-desc": "Un commerce qui soutient directement l'artisanat et l'agriculture rurale.",
            "val-3-title": "Qualité Premium",
            "val-3-desc": "Des contrôles de qualité rigoureux pour une expérience gustative et nutritionnelle exceptionnelle."
        },
        en: {
            "about-title": "Our Story",
            "about-subtitle": "From the earth to your table, discover our commitment to tradition, purity, and passion for authentic Algerian products.",
            "about-h1": "A passion for the land",
            "about-p1": "NutriScope was born from a simple desire: to reconnect consumers with the richness of the Algerian soil. We travel across regions to discover small passionate producers working in respect of ancient traditions.",
            "about-p2": "Whether it is cold-pressed extra virgin olive oil from Kabylie, or rare and precious honeys harvested in our mountains, each product has been carefully selected and tested for authenticity.",
            "about-h2": "Closer to the producers",
            "about-p3": "We firmly believe in fair and direct trade. By eliminating unnecessary middlemen, we allow our local farmers and beekeepers to be paid their true value while offering you fair prices.",
            "about-p4": "This direct link also guarantees complete traceability: we know the face, the story, and the farming techniques behind every bottle and jar sold on NutriScope.",
            "values-title": "Our Values",
            "val-1-title": "100% Natural",
            "val-1-desc": "No additives, no preservatives. Only the best that nature has to offer.",
            "val-2-title": "Local Support",
            "val-2-desc": "Trade that directly supports rural craftsmanship and agriculture.",
            "val-3-title": "Premium Quality",
            "val-3-desc": "Rigorous quality controls for an exceptional taste and nutritional experience."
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
