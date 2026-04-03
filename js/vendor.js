document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const localTranslations = {
        fr: {
            "login-title": "Espace Vendeur",
            "email-pro-placeholder": "Email professionnel",
            "password-placeholder": "Mot de passe",
            "confirm-password-placeholder": "Confirmer le mot de passe",
            "password-error": "Les mots de passe ne correspondent pas !",
            "forgot-password": "Mot de passe oublié ?",
            "forgot-pass-title": "Mot de passe oublié",
            "forgot-pass-desc": "Entrez votre adresse email pour recevoir un lien de réinitialisation.",
            "btn-send-link": "Envoyer le lien",
            "btn-login": "Se connecter",
            "switch-register": "Créer un profil vendeur",
            "register-pro-subtitle": "Inscription exclusive pour les professionnels et distributeurs.",
            "business-name-placeholder": "Nom de l'entreprise",
            "contact-name-placeholder": "Nom du contact",
            "phone-placeholder": "Numéro de téléphone",
            "select-product-type": "Produits vendus",
            "option-honey": "Miel (et dérivés)",
            "option-oil": "Huile d'olive",
            "location-placeholder": "Localisation (Wilaya / Ville)",
            "btn-register-pro": "Créer l'espace vendeur",
            "switch-login-pro": "Déjà inscrit ? Se connecter",
            "doc-license-label": "Licence de vendeur (Optionnel)",
            "doc-company-label": "Documents de société (Obligatoire)",
            "doc-individual-placeholder": "Scanner de votre licence de vendeur (.pdf, .jpg)",
            "doc-company-placeholder": "Registre du Commerce / NIF (.pdf, .jpg)",
            "doc-individual-help": "Document pour authentifier votre activité individuelle.",
            "doc-company-help": "Documents obligatoires pour authentifier votre entreprise."
        },
        en: {
            "login-title": "Vendor Space",
            "email-pro-placeholder": "Professional Email",
            "password-placeholder": "Password",
            "confirm-password-placeholder": "Confirm Password",
            "password-error": "Passwords do not match!",
            "forgot-password": "Forgot password?",
            "forgot-pass-title": "Forgot password",
            "forgot-pass-desc": "Enter your email address to receive a reset link.",
            "btn-send-link": "Send link",
            "btn-login": "Log in",
            "switch-register": "Create vendor profile",
            "register-pro-subtitle": "Exclusive registration for professionals and distributors.",
            "business-name-placeholder": "Business Name",
            "contact-name-placeholder": "Contact Name",
            "phone-placeholder": "Phone Number",
            "select-product-type": "Products sold",
            "option-honey": "Honey (and derivatives)",
            "option-oil": "Olive oil",
            "location-placeholder": "Location (State / City)",
            "btn-register-pro": "Create vendor space",
            "switch-login-pro": "Already registered? Log in",
            "doc-license-label": "Vendor License (Optional)",
            "doc-company-label": "Company Documents (Required)",
            "doc-individual-placeholder": "Scan of your vendor license (.pdf, .jpg)",
            "doc-company-placeholder": "Trade Register / Tax ID (.pdf, .jpg)",
            "doc-individual-help": "Document to authenticate your individual activity.",
            "doc-company-help": "Mandatory documents to authenticate your company."
        }
    };

    function applyLocalTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (localTranslations[lang] && localTranslations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = localTranslations[lang][key];
                } else if (el.tagName === 'OPTION') {
                    el.text = localTranslations[lang][key];
                } else {
                    el.textContent = localTranslations[lang][key];
                }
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

    // --- Dashboard & Session Logic ---
    function checkSession() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && currentUser.type === 'vendor') {
            showDashboard(currentUser);
        } else {
            // Keep auth forms visible
        }
    }

    function showDashboard(user) {
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const dashboard = document.getElementById('vendorDashboard');
        const pageTitle = document.getElementById('pageTitle');
        const switchBtn = document.getElementById('loginSwitchBtn');
        const subP = document.querySelector('#registerForm p[data-i18n="register-pro-subtitle"]');
        const selectionDiv = document.getElementById('vendorCategorySelection');

        if(loginForm) loginForm.style.display = 'none';
        if(registerForm) registerForm.style.display = 'none';
        if(switchBtn) switchBtn.style.display = 'none';
        if(subP) subP.style.display = 'none';
        if(selectionDiv) selectionDiv.style.display = 'none';
        
        if(dashboard) dashboard.style.display = 'block';
        if(pageTitle) pageTitle.textContent = "Mon Tableau de Bord";

        // Fill user info
        document.getElementById('dashVendorName').textContent = user.name;
        document.getElementById('dashVendorEmail').textContent = user.email;
        if (document.getElementById('dashVendorType')) {
            document.getElementById('dashVendorType').textContent = user.vendorType === 'enterprise' ? 'Entreprise' : 'Particulier';
        }

        renderMyProducts();
    }

    function renderMyProducts() {
        const productList = document.getElementById('myProductsList');
        const countEl = document.getElementById('countMyProducts');
        const userProducts = JSON.parse(localStorage.getItem('userProducts')) || [];
        
        if (userProducts.length > 0) {
            countEl.textContent = userProducts.length;
            productList.innerHTML = userProducts.map(p => `
                <div class="my-product-item">
                    <img src="${p.img || 'img/placeholder.jpg'}" alt="${p.name}">
                    <div class="prod-meta">
                        <h4>${p.name_fr || p.name}</h4>
                        <span>${p.price} DZD</span>
                    </div>
                </div>
            `).join('');
        } else {
            countEl.textContent = "0";
            productList.innerHTML = `
                <div class="empty-state">
                    <p>Vous n'avez pas encore publié de produit.</p>
                    <a href="add-product.html">Commencer maintenant</a>
                </div>
            `;
        }
    }

    window.logout = function() {
        localStorage.removeItem('currentUser');
        location.reload();
    };

    // --- Authentication Logic ---
    window.selectVendorCategory = function(type) {
        const catIndividual = document.getElementById('catIndividual');
        const catEnterprise = document.getElementById('catEnterprise');
        const regClientForm = document.getElementById('regClientForm');
        const individualFields = document.getElementById('individualFields');
        const enterpriseFields = document.getElementById('enterpriseFields');
        const vendorTypeInput = document.getElementById('vendorType');
        const docLabel = document.getElementById('docLabel');
        const docPlaceholderText = document.getElementById('docPlaceholderText');
        const docHelpText = document.getElementById('docHelpText');
        const legalDocInput = document.getElementById('legalDoc');
        const lang = localStorage.getItem('preferred-lang') || 'fr';

        if (type === 'individual') {
            catIndividual.style.borderColor = 'var(--primary)';
            catIndividual.style.background = 'rgba(82, 99, 21, 0.05)';
            catEnterprise.style.borderColor = '#eee';
            catEnterprise.style.background = '#fff';
            individualFields.style.display = 'block';
            enterpriseFields.style.display = 'none';
            vendorTypeInput.value = 'individual';
            
            if (legalDocInput) legalDocInput.required = false;
            if (docLabel) docLabel.textContent = localTranslations[lang]["doc-license-label"];
            if (docPlaceholderText) docPlaceholderText.textContent = localTranslations[lang]["doc-individual-placeholder"];
            if (docHelpText) docHelpText.textContent = localTranslations[lang]["doc-individual-help"];
        } else {
            catEnterprise.style.borderColor = 'var(--primary)';
            catEnterprise.style.background = 'rgba(82, 99, 21, 0.05)';
            catIndividual.style.borderColor = '#eee';
            catIndividual.style.background = '#fff';
            individualFields.style.display = 'none';
            enterpriseFields.style.display = 'block';
            vendorTypeInput.value = 'enterprise';

            if (legalDocInput) legalDocInput.required = true;
            if (docLabel) docLabel.textContent = localTranslations[lang]["doc-company-label"];
            if (docPlaceholderText) docPlaceholderText.textContent = localTranslations[lang]["doc-company-placeholder"];
            if (docHelpText) docHelpText.textContent = localTranslations[lang]["doc-company-help"];
        }

        regClientForm.style.display = 'flex';
    };

    const regFormWrapper = document.getElementById('registerForm');
    if (regFormWrapper) {
        const form = regFormWrapper.querySelector('form');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const p1 = document.getElementById('regPassword');
                const p2 = document.getElementById('regConfirmPassword');
                const err = document.getElementById('passError');
                if (p1 && p2 && err) {
                    if (p1.value !== p2.value) {
                        err.style.display = 'block';
                        return;
                    } else {
                        err.style.display = 'none';
                    }
                }

                const vendorType = document.getElementById('vendorType') ? document.getElementById('vendorType').value : 'individual';
                let vendorName = 'Vendeur';
                if (vendorType === 'enterprise') {
                    const bizInput = document.getElementById('businessName');
                    vendorName = bizInput && bizInput.value ? bizInput.value : 'Entreprise';
                } else {
                    const indivInput = document.getElementById('contactName') || document.querySelector('#individualFields input[type="text"]');
                    vendorName = indivInput && indivInput.value ? indivInput.value : 'Particulier';
                }

                const emailInput = document.getElementById('regEmail');

                localStorage.setItem('currentUser', JSON.stringify({
                    name: vendorName,
                    type: 'vendor',
                    vendorType: vendorType,
                    email: emailInput ? emailInput.value : ''
                }));

                form.style.display = 'none';
                if (document.getElementById('vendorCategorySelection')) document.getElementById('vendorCategorySelection').style.display = 'none';
                if (document.getElementById('loginSwitchBtn')) document.getElementById('loginSwitchBtn').style.display = 'none';
                if (document.getElementById('registerSuccess')) document.getElementById('registerSuccess').style.display = 'block';

                setTimeout(() => { location.reload(); }, 1500);
            });
        }
    }

    checkSession();
});

// Multi-select Dropdown Logic
window.toggleMultiSelect = function (event) {
    event.stopPropagation();
    const dropdown = document.getElementById('productTypeSelect');
    if (dropdown) dropdown.classList.toggle('active');
}

window.updateMultiSelectText = function () {
    const checkboxes = document.querySelectorAll('#productTypeSelect input[type="checkbox"]:checked');
    const textElement = document.getElementById('multiSelectText');
    const defaultText = localStorage.getItem('preferred-lang') === 'en' ? 'Products sold' : "Produits vendus";

    if (!textElement) return;

    if (checkboxes.length === 0) {
        textElement.textContent = defaultText;
    } else if (checkboxes.length === 1) {
        textElement.textContent = checkboxes[0].nextElementSibling.textContent;
    } else {
        textElement.textContent = localStorage.getItem('preferred-lang') === 'en' ? 'Multiple products selected' : 'Plusieurs produits sélectionnés';
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
    const dropdown = document.getElementById('productTypeSelect');
    if (dropdown && dropdown.classList.contains('active') && !dropdown.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

window.showRegister = function () {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
}

window.showLogin = function () {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.style.display = 'block';
    if (registerForm) registerForm.style.display = 'none';
}

// --- Autocomplete Wilayas ---
const wilayas = [
    "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
    "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
    "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
    "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
    "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
    "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
    "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
    "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
    "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
    "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
    "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
    "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
];

const wilayaInput = document.getElementById("wilayaInput");
const autocompleteList = document.getElementById("autocompleteList");

if (wilayaInput && autocompleteList) {
    wilayaInput.addEventListener("input", function () {
        const val = this.value;
        autocompleteList.innerHTML = "";
        if (!val) {
            autocompleteList.style.display = "none";
            return false;
        }
        autocompleteList.style.display = "block";

        let hasMatches = false;
        for (let i = 0; i < wilayas.length; i++) {
            const wilayaName = wilayas[i].split(" - ")[1];
            const wilayaNumber = wilayas[i].split(" - ")[0];
            if (wilayaName.toUpperCase().startsWith(val.toUpperCase()) || wilayaNumber.startsWith(val) || wilayas[i].toUpperCase().includes(val.toUpperCase())) {
                hasMatches = true;
                const itemArea = document.createElement("DIV");
                itemArea.style.padding = "12px 15px";
                itemArea.style.cursor = "pointer";
                itemArea.style.borderBottom = "1px solid #eee";
                itemArea.style.color = "var(--dark)";
                itemArea.style.fontSize = "0.95rem";
                itemArea.style.transition = "background 0.2s";

                itemArea.addEventListener("mouseover", () => itemArea.style.background = "#f5f7f2");
                itemArea.addEventListener("mouseout", () => itemArea.style.background = "transparent");

                // Highlight matching part
                const regex = new RegExp(`(${val})`, "gi");
                itemArea.innerHTML = wilayas[i].replace(regex, "<strong style='color:var(--primary);'>$1</strong>");

                itemArea.addEventListener("click", function (e) {
                    wilayaInput.value = wilayas[i];
                    autocompleteList.style.display = "none";
                });
                autocompleteList.appendChild(itemArea);
            }
        }
        if (!hasMatches) autocompleteList.style.display = "none";
    });

    document.addEventListener("click", function (e) {
        if (e.target !== wilayaInput && e.target !== autocompleteList) {
            autocompleteList.style.display = "none";
        }
    });
}
