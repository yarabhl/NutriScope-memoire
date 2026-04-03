document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    
    const localTranslations = {
        fr: {
            "agri-hero-title": "L'Héritage de la Terre",
            "agri-hero-sub": "Le respect des saisons, la préservation de la biodiversité et la transmission des savoir-faire ancestraux sont au cœur de l'agriculture de notre terroir.",
            "agri-tag-1": "Oléiculture",
            "agri-h1-title": "L'Art de l'Huile d'Olive",
            "agri-h1-desc": "Dans les montagnes de Kabylie et des Aurès, nos oléiculteurs perpétuent la récolte manuelle et la pression à froid. Aucun procédé chimique ni thermique n'altère la pureté des olives, garantissant ainsi une huile vierge extra d'une qualité inégalée, gorgée de lumière et de polyphénols.",
            "agri-feat-1": "Récolte artisanale à la main",
            "agri-feat-2": "Extraction à froid (moins de 27°C)",
            "agri-feat-3": "Aucun traitement chimique sur les sols",
            "agri-tag-2": "Apiculture Pastorale",
            "agri-h2-title": "Transhumance et Respect des Abeilles",
            "agri-h2-desc": "Le miel authentique exige des environnements préservés. Nos apiculteurs pratiquent la transhumance, déplaçant leurs ruches au gré des floraisons sauvages (jujubier, eucalyptus, lavande) vers des zones vierges de toute pollution industrielle ou agricole. Un pacte silencieux entre l'homme et l'abeille.",
            "agri-feat-4": "Ruches en zones sauvages protégées",
            "agri-feat-5": "Extraction à froid sans pasteurisation",
            "agri-feat-6": "Préservation et soin respectueux des colonies"
        },
        en: {
            "agri-hero-title": "The Heritage of the Land",
            "agri-hero-sub": "Respect for the seasons, preservation of biodiversity, and transmission of ancestral know-how are at the heart of our local agriculture.",
            "agri-tag-1": "Olive Growing",
            "agri-h1-title": "The Art of Olive Oil",
            "agri-h1-desc": "In the mountains of Kabylia and the Aurès, our olive growers continue manual harvesting and cold extraction. No chemical or thermal process alters the purity of the olives, guaranteeing extra virgin oil of unparalleled quality, full of light and polyphenols.",
            "agri-feat-1": "Artisanal hand picking",
            "agri-feat-2": "Cold extraction (under 27°C)",
            "agri-feat-3": "No chemical treatment on the soil",
            "agri-tag-2": "Pastoral Beekeeping",
            "agri-h2-title": "Transhumance and Respect for Bees",
            "agri-h2-desc": "Authentic honey requires preserved environments. Our beekeepers practice transhumance, moving their hives according to wild blooms (jujube, eucalyptus, lavender) to areas free of any industrial or agricultural pollution. A silent pact between man and bee.",
            "agri-feat-4": "Hives in protected wild areas",
            "agri-feat-5": "Cold extraction without pasteurization",
            "agri-feat-6": "Preservation and respectful care of colonies"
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
