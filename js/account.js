document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const localTranslations = {
        fr: {
            "account-title": "Mon Compte",
            "select-role-text": "Choisissez votre type de compte pour continuer :",
            "role-client-title": "Client",
            "role-client-desc": "Pour acheter des produits naturels et suivre vos commandes.",
            "role-btn-client": "Accéder",
            "role-vendor-title": "Vendeur",
            "role-vendor-desc": "Pour vendre vos produits artisanaux et gérer votre boutique.",
            "role-btn-vendor": "Accéder",
            "btn-login": "Se connecter",
            "btn-login-pro": "Se connecter",
            "btn-register": "Créer un compte",
            "btn-register-pro": "Créer mon profil vendeur",
            "switch-register": "Créer un nouveau compte",
            "switch-register-pro": "Devenir vendeur",
            "switch-login": "Déjà un compte ? Se connecter",
            "switch-login-pro": "Déjà un compte ? Se connecter",
            "email-placeholder": "Email",
            "email-pro-placeholder": "Email professionnel",
            "password-placeholder": "Mot de passe",
            "confirm-password-placeholder": "Confirmer le mot de passe",
            "name-placeholder": "Nom complet",
            "location-placeholder": "Localisation (Wilaya)",
            "phone-placeholder": "Numéro de téléphone",
            "password-error": "Les mots de passe ne correspondent pas !"
        },
        en: {
            "account-title": "My Account",
            "select-role-text": "Choose your account type to continue:",
            "role-client-title": "Customer",
            "role-client-desc": "To buy natural products and track your orders.",
            "role-btn-client": "Access",
            "role-vendor-title": "Vendor",
            "role-vendor-desc": "To sell your artisanal products and manage your shop.",
            "role-btn-vendor": "Access",
            "btn-login": "Log in",
            "btn-login-pro": "Log in",
            "btn-register": "Create an account",
            "btn-register-pro": "Create vendor profile",
            "switch-register": "Create new account",
            "switch-register-pro": "Become a vendor",
            "switch-login": "Already have an account? Log in",
            "switch-login-pro": "Already have an account? Log in",
            "email-placeholder": "Email",
            "email-pro-placeholder": "Professional Email",
            "password-placeholder": "Password",
            "confirm-password-placeholder": "Confirm Password",
            "name-placeholder": "Full Name",
            "location-placeholder": "Location (State)",
            "phone-placeholder": "Phone Number",
            "password-error": "Passwords do not match!"
        }
    };

    function applyLocales(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (localTranslations[lang] && localTranslations[lang][key]) {
                if (el.tagName === 'INPUT') el.placeholder = localTranslations[lang][key];
                else el.textContent = localTranslations[lang][key];
            }
        });
    }
    applyLocales(currentLang);

    // --- Core Logic ---
    let selectedRole = null;

    window.selectRole = function(role) {
        selectedRole = role;
        document.getElementById('roleSelectionScreen').style.display = 'none';
        
        if (role === 'client') {
            document.getElementById('clientSection').style.display = 'block';
            document.getElementById('vendorSection').style.display = 'none';
            document.getElementById('pageTitle').textContent = (localStorage.getItem('preferred-lang') === 'en') ? "Customer Area" : "Espace Client";
            toggleForm('clientLogin');
        } else {
            document.getElementById('clientSection').style.display = 'none';
            document.getElementById('vendorSection').style.display = 'block';
            document.getElementById('pageTitle').textContent = (localStorage.getItem('preferred-lang') === 'en') ? "Vendor Area" : "Espace Vendeur";
            toggleForm('vendorLogin');
        }
        document.getElementById('backToRoleSelection').style.display = 'block';
    };

    window.backToRoleSelect = function() {
        document.getElementById('roleSelectionScreen').style.display = 'block';
        document.getElementById('clientSection').style.display = 'none';
        document.getElementById('vendorSection').style.display = 'none';
        document.getElementById('backToRoleSelection').style.display = 'none';
        document.getElementById('pageTitle').textContent = (localStorage.getItem('preferred-lang') === 'en') ? "My Account" : "Mon Compte";
    };

    window.toggleForm = function(target) {
        const sections = ['clientLogin', 'clientRegister', 'vendorLogin', 'vendorRegister'];
        sections.forEach(s => {
            const el = document.getElementById(s + 'Form');
            if (el) el.style.display = (s === target) ? 'block' : 'none';
        });
    };

    window.togglePassword = function(id, icon) {
        const input = document.getElementById(id);
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    };

    // --- Auth Logic ---
    window.handleLogin = function(e, role) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        if (!validateEmail(email)) {
            window.showNotification("Email invalide !", "error");
            return;
        }
        const user = {
            name: email.split('@')[0],
            email: email,
            type: role
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.showNotification(role === 'client' ? "Bienvenue !" : "Boutique Prête !");
        setTimeout(() => location.reload(), 1500);
    };

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validateAlgerianPhone(phone) {
        const re = /^0[567][0-9]{8}$/;
        return re.test(phone);
    }

    window.logout = function() {
        localStorage.removeItem('currentUser');
        location.reload();
    };

    // --- Autocomplete ---
    const wilayas = ["01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna", "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira", "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda", "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine", "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla", "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès", "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela", "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma", "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar", "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt", "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"];

    function setupWilaya(inputId, listId) {
        const input = document.getElementById(inputId);
        const list = document.getElementById(listId);
        if (!input || !list) return;

        input.addEventListener('input', () => {
            const val = input.value;
            list.innerHTML = '';
            if (!val) { list.style.display = 'none'; return; }
            const matches = wilayas.filter(w => {
                 const parts = w.split('-');
                 const code = parts[0].trim();
                 const name = parts[1].trim().toLowerCase();
                 return name.startsWith(val.toLowerCase()) || code.startsWith(val);
            });
            if (matches.length > 0) {
                list.style.display = 'block';
                matches.forEach(m => {
                    const div = document.createElement('div');
                    div.className = 'autocomplete-item';
                    div.textContent = m;
                    div.onclick = () => { input.value = m; list.style.display = 'none'; };
                    list.appendChild(div);
                });
            } else { list.style.display = 'none'; }
        });
    }
    setupWilaya('clientWilayaInput', 'clientWilayaList');
    setupWilaya('vendorWilayaInput', 'vendorWilayaList');

    // --- Registration Logic ---
    function handleRegister(formId, role) {
        const form = document.getElementById(formId);
        if (!form) return;
        form.onsubmit = function(e) {
            e.preventDefault();
            const name = form.querySelector('input[id*="Name"]').value;
            const email = form.querySelector('input[type="email"]').value;
            const phone = form.querySelector('input[type="tel"]').value;
            const pass = form.querySelector('input[id*="Pass"]').value;
            const confirmPass = form.querySelector('input[id*="ConfirmPass"]').value;
            const errorDiv = document.getElementById(role + 'PassError');
            const photoPreview = document.getElementById(role + 'PhotoPreview');
            const photo = photoPreview ? photoPreview.dataset.photo : null;

            // Extra Vendor Fields
            let vendorData = {};
            if (role === 'vendor') {
                const type = form.querySelector('input[name="vendorType"]:checked').value;
                vendorData = {
                    vendorType: type,
                    companyName: document.getElementById('regVendorName').value,
                    director: document.getElementById('regVendorDirector').value,
                    partners: document.getElementById('regVendorPartners').value
                };
            }
            if (!validateEmail(email)) {
                window.showNotification("Email invalide !", "error");
                return;
            }
            if (!validateAlgerianPhone(phone)) {
                window.showNotification("Numéro de téléphone invalide (Ex: 05, 06, 07 + 8 chiffres) !", "error");
                return;
            }
            if (pass !== confirmPass) {
                if (errorDiv) errorDiv.style.display = 'block';
                return;
            } else if (errorDiv) {
                errorDiv.style.display = 'none';
            }

            const hasDoc = !!form.querySelector('input[type="file"][id*="Doc"]')?.files[0];
            const user = { name, email, phone, type: role, photo, hasDoc, ...vendorData };
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.showNotification("Compte créé avec succès !");
            setTimeout(() => location.reload(), 1500);
        };
    }
    handleRegister('regClientForm', 'client');
    handleRegister('regVendorForm', 'vendor');

    // --- Profile Photo Preview ---
    window.previewProfilePhoto = function(input, previewId) {
        const file = input.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const preview = document.getElementById(previewId);
                preview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
                preview.dataset.photo = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

    // --- Vendor Type Toggle ---
    window.toggleVendorFields = function(type) {
        const entFields = document.getElementById('enterpriseFields');
        const docLabel = document.getElementById('docLabel');
        const typePart = document.getElementById('typePart');
        const typeEnt = document.getElementById('typeEnt');

        if (type === 'entreprise') {
            entFields.style.display = 'block';
            docLabel.textContent = "Registre du Commerce / Documents (Obligatoire)";
            document.getElementById('regVendorDoc').required = true;
            document.getElementById('regVendorName').placeholder = "Nom de l'entreprise";
            typeEnt.classList.add('active');
            typePart.classList.remove('active');
        } else {
            entFields.style.display = 'none';
            docLabel.textContent = "Justificatif d'activité (Optionnel)";
            document.getElementById('regVendorDoc').required = false;
            document.getElementById('regVendorName').placeholder = "Nom complet";
            typePart.classList.add('active');
            typeEnt.classList.remove('active');
        }
    };

    // --- Vendor Dashboard Products ---
    function renderVendorProducts() {
        const grid = document.getElementById('vendorProductsGrid');
        if (!grid) return;

        const products = JSON.parse(localStorage.getItem('userProducts')) || [];
        if (products.length === 0) {
            grid.innerHTML = '<p class="empty-msg">Aucun produit publié.</p>';
            document.getElementById('countMyProducts').textContent = '0';
            return;
        }

        document.getElementById('countMyProducts').textContent = products.length;
        grid.innerHTML = products.map(p => `
            <div class="mini-product-card">
                <img src="${p.img}" alt="${p.name}">
                <div class="mini-info">
                    <h4>${p.name}</h4>
                    <p>${p.price} DZD</p>
                    <span class="badge ${p.hasLabDoc ? 'certified' : ''}">${p.hasLabDoc ? 'Vérifié' : 'En attente'}</span>
                </div>
                <button class="delete-product-btn" onclick="deleteUserProduct('${p.id}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    window.deleteUserProduct = function(id) {
        if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
            let products = JSON.parse(localStorage.getItem('userProducts')) || [];
            products = products.filter(p => p.id !== id);
            localStorage.setItem('userProducts', JSON.stringify(products));
            renderVendorProducts();
            window.showNotification('Produit supprimé.');
        }
    };

    // --- Forgot Password Flow ---
    window.showForgotModal = function() {
        const modal = document.getElementById('forgotPassModal');
        modal.classList.add('show');
        renderForgotStep1();
    };

    window.closeForgotModal = function() {
        document.getElementById('forgotPassModal').classList.remove('show');
    };

    function renderForgotStep1() {
        const modal = document.getElementById('forgotPassModal');
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-close" onclick="closeForgotModal()">&times;</div>
                <h3>Récupérer mon compte</h3>
                <p>Choisissez une méthode pour réinitialiser votre mot de passe :</p>
                <div class="forgot-options">
                    <button class="forgot-opt-btn" onclick="renderForgotStep2('email')">
                        <i class="fa-solid fa-envelope"></i> Par Email
                    </button>
                    <button class="forgot-opt-btn" onclick="renderForgotStep2('sms')">
                        <i class="fa-solid fa-comment-sms"></i> Par SMS
                    </button>
                </div>
            </div>
        `;
    }

    window.renderForgotStep2 = function(method) {
        const modal = document.getElementById('forgotPassModal');
        const isEmail = method === 'email';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-close" onclick="closeForgotModal()">&times;</div>
                <button class="back-btn" onclick="renderForgotStep1()"><i class="fa-solid fa-arrow-left"></i></button>
                <h3>${isEmail ? 'Réinitialisation par Email' : 'Réinitialisation par SMS'}</h3>
                <p>${isEmail ? 'Entrez votre email pour recevoir le lien :' : 'Entrez votre numéro pour recevoir le code :'}</p>
                <form class="account-form" onsubmit="handleForgotSubmit(event, '${method}')">
                    <input type="${isEmail ? 'email' : 'tel'}" id="forgotInput" placeholder="${isEmail ? 'Email' : 'Numéro de téléphone'}" required>
                    <button type="submit" class="submit-btn">Envoyer</button>
                </form>
            </div>
        `;
    };

    window.handleForgotSubmit = function(e, method) {
        e.preventDefault();
        const val = document.getElementById('forgotInput').value;
        if (method === 'email' && !validateEmail(val)) return window.showNotification("Email invalide", "error");
        if (method === 'sms' && !validateAlgerianPhone(val)) return window.showNotification("Numéro invalide", "error");

        window.showNotification(method === 'email' ? "Lien de validation envoyé à " + val : "Code de vérification envoyé à " + val);
        
        if (method === 'sms') {
            renderForgotStep3();
        } else {
            setTimeout(closeForgotModal, 1000);
        }
    };

    function renderForgotStep3() {
        const modal = document.getElementById('forgotPassModal');
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-close" onclick="closeForgotModal()">&times;</div>
                <h3>Vérification SMS</h3>
                <p>Entrez le code à 6 chiffres reçu :</p>
                <div class="code-inputs" style="display: flex; gap: 10px; justify-content: center; margin: 20px 0;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <input type="text" maxlength="1" class="code-box" style="width: 40px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                </div>
                <button class="submit-btn" onclick="window.showNotification('Mot de passe réinitialisé !'); closeForgotModal();">Vérifier</button>
            </div>
        `;
    }

    // --- Init Session ---
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        document.getElementById('roleSelectionScreen').style.display = 'none';
        document.getElementById('backToRoleSelection').style.display = 'none';
        if (user.type === 'client') {
            document.getElementById('clientDashboard').style.display = 'block';
            document.getElementById('dashClientName').textContent = user.name;
            document.getElementById('dashClientEmail').textContent = user.email;
            if (user.photo) {
                document.querySelector('#clientDashboard .user-avatar').innerHTML = `<img src="${user.photo}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            }
        } else {
            document.getElementById('vendorDashboard').style.display = 'block';
            document.getElementById('dashVendorName').textContent = user.vendorType === 'entreprise' ? user.companyName : user.name;
            document.getElementById('dashVendorEmail').textContent = user.email;
            if (user.photo) {
                document.querySelector('#vendorDashboard .user-avatar').innerHTML = `<img src="${user.photo}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            }
            if (user.hasDoc) {
                document.getElementById('verifiedBadge').style.display = 'inline-block';
            }
            renderVendorProducts();
        }
    }
});
