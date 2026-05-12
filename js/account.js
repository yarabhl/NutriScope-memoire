document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const localTranslations = {
        fr: {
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
            "btn-login": "Se connecter",
            "btn-register": "S'inscrire",
            "switch-register": "Créer un nouveau compte",
            "switch-register-producer": "Devenir producteur",
            "switch-register-delivery": "Devenir livreur",
            "switch-register-logistics": "Créer un compte logistique",
            "switch-register-warehouse": "Compte magasinier",
            "switch-login": "Déjà un compte ? Se connecter",
            "email-placeholder": "Email",
            "email-pro-placeholder": "Email professionnel",
            "password-placeholder": "Mot de passe",
            "confirm-password-placeholder": "Confirmer",
            "name-placeholder": "Nom complet",
            "location-placeholder": "Localisation (Wilaya)",
            "phone-placeholder": "Téléphone",
            "password-error": "Les mots de passe ne correspondent pas !",
            "photo-label": "Ajouter une photo",
            "producer-name-placeholder": "Nom de l'exploitation",
            "producer-type-label": "Type de production",
            "type-maraicher": "Maraîcher / Agriculture",
            "type-transformateur": "Transformateur (Artisan)",
            "type-industriel": "Industriel alimentaire",
            "bio-cert-label": "Certificat Bio / Qualité",
            "vehicle-label": "Type de véhicule",
            "veh-moto": "Moto",
            "veh-car": "Voiture",
            "veh-truck": "Camion / Fourgon",
            "permit-placeholder": "N° de Permis",
            "permit-photo-label": "Photo du permis de conduire",
            "agency-placeholder": "Nom de l'agence",
            "coverage-placeholder": "Zone de couverture",
            "warehouse-name-placeholder": "Nom de l'entrepôt",
            "exp-placeholder": "Années d'expérience"
        },
        en: {
            "account-title": "My Account",
            "select-role-text": "Choose your account type to continue:",
            "role-client-title": "Customer",
            "role-client-desc": "To buy natural products and track your orders.",
            "role-producer-title": "Producer",
            "role-producer-desc": "To grow, process and offer your local products.",
            "role-delivery-title": "Driver",
            "role-delivery-desc": "To ensure transportation and delivery of products.",
            "role-logistics-title": "Logistics",
            "role-logistics-desc": "To manage flows and coordinate shipments.",
            "role-warehouse-title": "Warehouse",
            "role-warehouse-desc": "To manage stock and storage of products.",
            "role-btn-common": "Access",
            "btn-login": "Log in",
            "btn-register": "Register",
            "switch-register": "Create new account",
            "switch-register-producer": "Become a producer",
            "switch-register-delivery": "Become a driver",
            "switch-register-logistics": "Logistics account",
            "switch-register-warehouse": "Warehouse account",
            "switch-login": "Already have an account? Log in",
            "email-placeholder": "Email",
            "email-pro-placeholder": "Professional Email",
            "password-placeholder": "Password",
            "confirm-password-placeholder": "Confirm",
            "name-placeholder": "Full Name",
            "location-placeholder": "Location (State)",
            "phone-placeholder": "Phone Number",
            "password-error": "Passwords do not match!",
            "photo-label": "Add a photo",
            "producer-name-placeholder": "Farm/Company Name",
            "producer-type-label": "Production Type",
            "type-maraicher": "Gardener / Agriculture",
            "type-transformateur": "Processor (Artisan)",
            "type-industriel": "Food Industry",
            "bio-cert-label": "Bio / Quality Certificate",
            "vehicle-label": "Vehicle Type",
            "veh-moto": "Motorcycle",
            "veh-car": "Car",
            "veh-truck": "Truck / Van",
            "permit-placeholder": "License ID",
            "permit-photo-label": "Driver's license photo",
            "agency-placeholder": "Agency Name",
            "coverage-placeholder": "Coverage Area",
            "warehouse-name-placeholder": "Warehouse Name",
            "exp-placeholder": "Years of Experience"
        },
        ar: {
            "account-title": "حسابي",
            "select-role-text": "اختر نوع حسابك للمتابعة:",
            "role-client-title": "زبون",
            "role-client-desc": "لشراء المنتجات الطبيعية وتتبع طلباتك.",
            "role-producer-title": "منتج",
            "role-producer-desc": "لزرع، معالجة وعرض منتجاتك المحلية.",
            "role-delivery-title": "موصّل",
            "role-delivery-desc": "لضمان نقل وتوصيل المنتجات.",
            "role-logistics-title": "لوجستيك",
            "role-logistics-desc": "لإدارة التدفقات وتنسيق الشحنات.",
            "role-warehouse-title": "مخزني",
            "role-warehouse-desc": "لإدارة المخزون وتخزين المنتجات.",
            "role-btn-common": "دخول",
            "btn-login": "تسجيل الدخول",
            "btn-register": "إنشاء حساب",
            "switch-register": "إنشاء حساب جديد",
            "switch-register-producer": "كن منتجاً",
            "switch-register-delivery": "كن موصلاً",
            "switch-register-logistics": "حساب لوجستيك",
            "switch-register-warehouse": "حساب مخزني",
            "switch-login": "لديك حساب بالفعل؟ سجل دخولك",
            "email-placeholder": "البريد الإلكتروني",
            "email-pro-placeholder": "البريد المهني",
            "password-placeholder": "كلمة المرور",
            "confirm-password-placeholder": "تأكيد",
            "name-placeholder": "الاسم الكامل",
            "location-placeholder": "الموقع (الولاية)",
            "phone-placeholder": "رقم الهاتف",
            "password-error": "كلمات المرور غير متطابقة!",
            "photo-label": "أضف صورة",
            "producer-name-placeholder": "اسم المزرعة/الشركة",
            "producer-type-label": "نوع الإنتاج",
            "type-maraicher": "خضروات / زراعة",
            "type-transformateur": "محول (حرفي)",
            "type-industriel": "صناعة غذائية",
            "bio-cert-label": "شهادة بيو / الجودة",
            "vehicle-label": "نوع المركبة",
            "veh-moto": "دراجة نارية",
            "veh-car": "سيارة",
            "veh-truck": "شاحنة / فورغون",
            "permit-placeholder": "رقم الرخصة",
            "permit-photo-label": "صورة رخصة السياقة",
            "agency-placeholder": "اسم الوكالة",
            "coverage-placeholder": "منطقة التغطية",
            "warehouse-name-placeholder": "اسم المخزن",
            "exp-placeholder": "سنوات الخبرة"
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
        
        const sections = ['client', 'producer', 'delivery', 'logistics', 'warehouse', 'agent'];
        sections.forEach(s => {
            const el = document.getElementById(s + 'Section');
            if (el) el.style.display = (s === role) ? 'block' : 'none';
        });

        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const titles = {
            fr: { client: "Espace Client", producer: "Espace Producteur", delivery: "Espace Livreur", logistics: "Espace Logistique", warehouse: "Espace Magasinier", agent: "Espace Agent" },
            en: { client: "Customer Area", producer: "Producer Area", delivery: "Driver Area", logistics: "Logistics Area", warehouse: "Warehouse Area", agent: "Agent Area" }
        };
        
        document.getElementById('pageTitle').textContent = titles[lang][role] || "Mon Compte";
        toggleForm(role + 'Register');
        document.getElementById('backToRoleSelection').style.display = 'block';
    };

    window.backToRoleSelect = function() {
        document.getElementById('roleSelectionScreen').style.display = 'block';
        const sections = ['client', 'producer', 'delivery', 'logistics', 'warehouse', 'agent'];
        sections.forEach(s => {
            const el = document.getElementById(s + 'Section');
            if (el) el.style.display = 'none';
        });
        document.getElementById('backToRoleSelection').style.display = 'none';
        document.getElementById('pageTitle').textContent = (localStorage.getItem('preferred-lang') === 'en') ? "My Account" : "Mon Compte";
    };

    window.toggleForm = function(target) {
        const sections = [
            'clientLogin', 'clientRegister', 
            'producerLogin', 'producerRegister',
            'deliveryLogin', 'deliveryRegister',
            'logisticsLogin', 'logisticsRegister',
            'warehouseLogin', 'warehouseRegister',
            'agentLogin', 'agentRegister'
        ];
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
        localStorage.setItem('userRole', role);
        window.showNotification(role === 'client' ? "Bienvenue !" : "Connexion réussie !");
        setTimeout(() => {
            if (role === 'logistics') {
                window.location.href = 'logistics.html';
            } else if (role === 'warehouse') {
                window.location.href = 'warehouse.html';
            } else if (role === 'delivery') {
                window.location.href = 'deliveries.html';
            } else if (role === 'agent') {
                window.location.href = 'agent-dashboard.html';
            } else {
                location.reload();
            }
        }, 1500);
    };

    function validateEmail(email) {
        // Strict regex: name @ domain . 2+ chars TLD
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    }

    function validateAlgerianPhone(phone) {
        const re = /^0[567][0-9]{8}$/;
        return re.test(phone);
    }

    window.logout = function() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('role');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userType');
        
        // Redirect to home page to force a full navigation reset
        window.location.href = 'index.html';
    };

    function showFieldError(inputId, message) {
        const errorDiv = document.getElementById(inputId + '-error');
        const input = document.getElementById(inputId);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.add('active');
        }
        if (input) {
            input.style.borderColor = '#e74c3c';
        }
    }

    function clearFieldErrors(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        const errorDivs = form.querySelectorAll('.field-error');
        const inputs = form.querySelectorAll('input, select');
        errorDivs.forEach(div => {
            div.textContent = '';
            div.classList.remove('active');
        });
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }

    // --- Autocomplete ---
    const wilayas = ["23 - Annaba"];

    function setupWilaya(inputId, listId) {
        const input = document.getElementById(inputId);
        const list = document.getElementById(listId);
        if (!input || !list) return;

        input.addEventListener('input', () => {
            const val = input.value;
            list.innerHTML = '';
            if (!val) { list.style.display = 'none'; return; }
            const matches = wilayas.filter(w => {
                 const name = w.split('-')[1].trim().toLowerCase();
                 return name.startsWith(val.toLowerCase());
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
    setupWilaya('producerWilayaInput', 'producerWilayaList');
    setupWilaya('deliveryWilayaInput', 'deliveryWilayaList');
    setupWilaya('settWilayaInput', 'settWilayaList');

    // --- View & Settings Logic ---
    window.toggleView = function(target) {
        const dashboard = document.getElementById('clientDashboard');
        const settings = document.getElementById('clientSettingsView');
        
        if (target === 'settings') {
            const user = JSON.parse(localStorage.getItem('currentUser'));
            if (!user) return;
            
            // Fill current data
            document.getElementById('settName').value = user.name || '';
            document.getElementById('settEmail').value = user.email || '';
            document.getElementById('settWilayaInput').value = user.location || '';
            
            const preview = document.getElementById('settPhotoPreview');
            if (user.photo) {
                preview.innerHTML = `<img src="${user.photo}" alt="Profile">`;
                preview.dataset.photo = user.photo;
            } else {
                preview.innerHTML = '<i class="fa-solid fa-camera"></i>';
                delete preview.dataset.photo;
            }

            dashboard.style.display = 'none';
            settings.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            dashboard.style.display = 'block';
            settings.style.display = 'none';
            clearFieldErrors('clientSettingsView');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    window.saveAllSettings = function() {
        const viewId = 'clientSettingsView';
        clearFieldErrors(viewId);
        
        const nameInput = document.getElementById('settName');
        const emailInput = document.getElementById('settEmail');
        const locationInput = document.getElementById('settWilayaInput');
        const passInput = document.getElementById('settPass');
        const confirmInput = document.getElementById('settConfirmPass');
        const photo = document.getElementById('settPhotoPreview').dataset.photo;

        const name = nameInput.value;
        const email = emailInput.value;
        const location = locationInput.value;
        const pass = passInput.value;
        const confirm = confirmInput.value;

        let hasError = false;

        // Profile validation
        if (name.length < 3) {
            showFieldError('settName', "Le nom doit contenir au moins 3 caractères.");
            hasError = true;
        }
        if (!validateEmail(email)) {
            showFieldError('settEmail', "Email invalide !");
            hasError = true;
        }
        if (!location) {
            showFieldError('settWilayaInput', "Localisation obligatoire.");
            hasError = true;
        }

        // Security validation (only if pass is not empty)
        if (pass) {
            if (pass.length < 6) {
                showFieldError('settPass', "Minimum 6 caractères.");
                hasError = true;
            } else if (!/[a-zA-Z]/.test(pass) || !/[0-9!@#$%^&*]/.test(pass)) {
                showFieldError('settPass', "Incluez des lettres et chiffres/symboles.");
                hasError = true;
            }
            if (pass !== confirm) {
                showFieldError('settConfirmPass', "Les mots de passe ne correspondent pas !");
                hasError = true;
            }
        }

        if (hasError) return;

        // Save
        const user = JSON.parse(localStorage.getItem('currentUser'));
        user.name = name;
        user.email = email;
        user.location = location;
        if (photo) user.photo = photo;
        if (pass) user.password = pass;

        localStorage.setItem('currentUser', JSON.stringify(user));
        window.showNotification("Toutes les modifications ont été enregistrées !");
        
        setTimeout(() => {
            location.reload(); // Refresh to update all UI links and labels
        }, 1000);
    };

    // --- Registration Logic ---
    function handleRegister(formId, role) {
        const form = document.getElementById(formId);
        if (!form) return;
        form.onsubmit = function(e) {
            e.preventDefault();
            clearFieldErrors(formId);

            const nameInput = form.querySelector('input[placeholder*="Nom"], input[id*="Name"], input[id*="Agency"]');
            const emailInput = form.querySelector('input[type="email"]');
            const phoneInput = form.querySelector('input[type="tel"]');
            const passInput = form.querySelector('input[id*="Pass"]:not([id*="Confirm"])');
            const confirmPassInput = form.querySelector('input[id*="ConfirmPass"]');
            const wilayaInput = document.getElementById(role + 'WilayaInput');

            const name = nameInput?.value;
            const email = emailInput?.value;
            const phone = phoneInput?.value;
            const pass = passInput?.value;
            const confirmPass = confirmPassInput?.value;

            let hasError = false;

            if (name && name.length < 3) {
                showFieldError(nameInput.id, "Le nom doit contenir au moins 3 caractères.");
                hasError = true;
            }
            if (!validateEmail(email)) {
                showFieldError(emailInput.id, "Structure d'email invalide (ex: nom@domaine.com) !");
                hasError = true;
            }
            if (pass.length < 6) {
                showFieldError(passInput.id, "Le mot de passe doit contenir au moins 6 caractères.");
                hasError = true;
            } else if (!/[a-zA-Z]/.test(pass) || !/[0-9!@#$%^&*]/.test(pass)) {
                showFieldError(passInput.id, "Le mot de passe doit contenir des lettres et des chiffres/caractères spéciaux.");
                hasError = true;
            }
            if (confirmPass !== pass) {
                showFieldError(confirmPassInput.id, "Les mots de passe ne correspondent pas !");
                hasError = true;
            }
            if (phone && !validateAlgerianPhone(phone)) {
                showFieldError(phoneInput.id, "Numéro de téléphone invalide !");
                hasError = true;
            }
            if (!wilayaInput?.value) {
                showFieldError(wilayaInput.id, "Veuillez sélectionner votre localisation.");
                hasError = true;
            }



            if (hasError) return;

            // Role specific data
            let extraData = {};

            if (role === 'delivery') {
                extraData.vehicle = document.getElementById('regDeliveryVehicle').value;
                extraData.permitNumber = document.getElementById('regDeliveryPermit').value;
                extraData.hasPermitDoc = !!document.getElementById('regDeliveryPermitDoc').files[0];
            } else if (role === 'logistics') {
                extraData.agency = document.getElementById('regLogisticsAgency').value;
                extraData.coverage = document.getElementById('regLogisticsCover').value;
            } else if (role === 'warehouse') {
                extraData.warehouseName = document.getElementById('regWarehouseName').value;
                extraData.experience = document.getElementById('regWarehouseExp').value;
            }

            const location = wilayaInput?.value;

            const user = { name, email, phone, type: role, location, ...extraData };
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('userRole', role);
            window.showNotification("Bienvenue ! Inscription réussie.");
            setTimeout(() => location.reload(), 300);
        };
    }
    handleRegister('regClientForm', 'client');
    handleRegister('regProducerForm', 'producer');
    handleRegister('regDeliveryForm', 'delivery');
    handleRegister('regLogisticsForm', 'logistics');
    handleRegister('regWarehouseForm', 'warehouse');
    handleRegister('regAgentForm', 'agent');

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
        
        // Hide all selection sections
        ['client', 'producer', 'delivery', 'logistics', 'warehouse'].forEach(s => {
            const el = document.getElementById(s + 'Section');
            if (el) el.style.display = 'none';
        });

        if (user.type === 'client') {
            document.getElementById('clientDashboard').style.display = 'block';
            document.getElementById('dashClientName').textContent = user.name;
            document.getElementById('dashClientEmail').textContent = user.email;
            
            const badge = document.getElementById('dashUserTypeBadge');
            if (badge) {
                badge.textContent = 'Client';
            }

            // --- Update Order Count ---
            const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            const userOrders = allOrders.filter(o => o.userId === (user.email || user.username));
            const countEl = document.getElementById('dashOrderCount');
            if (countEl) countEl.textContent = userOrders.length;
            if (user.photo) {
                document.querySelector('#clientDashboard .user-avatar').innerHTML = `<img src="${user.photo}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            }
        } else {
            // For other roles (Producer, Delivery, etc.)
            document.getElementById('vendorDashboard').style.display = 'block';
            document.getElementById('dashVendorName').textContent = user.name;
            document.getElementById('dashVendorEmail').textContent = user.email;
            
            const badge = document.querySelector('.badge.premium');
            const roleNames = { 
                producer: "Producteur", 
                delivery: "Livreur", 
                logistics: "Logistique", 
                warehouse: "Magasinier" 
            };
            if (badge) badge.textContent = roleNames[user.type] || "Membre Pro";

            if (user.photo) {
                document.querySelector('#vendorDashboard .user-avatar').innerHTML = `<img src="${user.photo}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            }

            // --- Specific UI for Non-Producers (Delivery, etc.) ---
            if (user.type !== 'producer') {
                // Hide "Add Product" and products grid
                const addBtn = document.getElementById('addProductBtn');
                if (addBtn) addBtn.style.display = 'none';
                
                const grid = document.getElementById('vendorProductsGrid');
                if (grid) grid.style.display = 'none';

                const sectionTitle = document.getElementById('producerSectionTitle');
                
                // Customize labels based on role
                if (user.type === 'delivery') {
                    if (sectionTitle) sectionTitle.textContent = "Historique des Courses";
                    document.getElementById('labelMyProducts').textContent = "Courses terminées";
                    document.getElementById('labelMySales').textContent = "Livraisons actives";

                    // ── Compute real delivery stats from localStorage ──
                    const allOrders  = JSON.parse(localStorage.getItem('userOrders') || '[]');
                    const myOrders   = allOrders.filter(o => o.assignedTo === user.email);

                    const completed  = myOrders.filter(o => o.status === 'delivered').length;
                    const active     = myOrders.filter(o =>
                        o.status === 'processing' || o.status === 'shipped'
                    ).length;

                    const elCompleted = document.getElementById('countMyProducts');
                    const elActive    = document.getElementById('countMySales');

                    if (elCompleted) {
                        elCompleted.textContent = completed;
                        elCompleted.style.color = completed > 0 ? '#16a34a' : '';
                    }
                    if (elActive) {
                        elActive.textContent = active;
                        elActive.style.color = active > 0 ? '#3b82f6' : '';
                    }

                    // Show delivery quick-access menu, hide producer products section
                    const deliveryMenu = document.getElementById('deliveryQuickAccess');
                    const producerSection = document.getElementById('producerActionsSection');
                    if (deliveryMenu)     deliveryMenu.style.display = 'block';
                    if (producerSection)  producerSection.style.display = 'none';

                    // Change the dashboard header icon to a truck
                    const avatarEl = document.querySelector('#vendorDashboard .user-avatar i');
                    if (avatarEl) {
                        avatarEl.className = 'fa-solid fa-truck-fast';
                        avatarEl.style.color = '#526315';
                    }
                } else if (user.type === 'logistics') {
                    if (sectionTitle) sectionTitle.textContent = "Centre Logistique";
                    document.getElementById('labelMyProducts').textContent = "Commandes gérées";
                    document.getElementById('labelMySales').textContent    = "Alertes actives";

                    // ── Compute real logistics stats from localStorage ──
                    const allOrdersL  = JSON.parse(localStorage.getItem('userOrders') || '[]');
                    const totalManaged = allOrdersL.length;
                    const alertCount   = allOrdersL.filter(o => o.issue).length;

                    const elManaged = document.getElementById('countMyProducts');
                    const elAlerts  = document.getElementById('countMySales');
                    if (elManaged) {
                        elManaged.textContent = totalManaged;
                        elManaged.style.color = totalManaged > 0 ? '#1e3a5f' : '';
                    }
                    if (elAlerts) {
                        elAlerts.textContent = alertCount;
                        elAlerts.style.color = alertCount > 0 ? '#ef4444' : '';
                    }

                    // Show logistics quick-access, hide producer section
                    const logiMenu      = document.getElementById('logiQuickAccess');
                    const producerSec   = document.getElementById('producerActionsSection');
                    if (logiMenu)    logiMenu.style.display = 'block';
                    if (producerSec) producerSec.style.display = 'none';

                    // Change icon to network-wired
                    const avatarElL = document.querySelector('#vendorDashboard .user-avatar i');
                    if (avatarElL) {
                        avatarElL.className = 'fa-solid fa-network-wired';
                        avatarElL.style.color = '#1e3a5f';
                    }
                } else if (user.type === 'warehouse') {
                    if (sectionTitle) sectionTitle.textContent = "Gestion des Stocks";
                    document.getElementById('labelMyProducts').textContent = "Articles";
                    document.getElementById('labelMySales').textContent = "Mouvements";
                } else if (user.type === 'agent') {
                    if (sectionTitle) sectionTitle.textContent = "Gestion Financière";
                    document.getElementById('labelMyProducts').textContent = "Paiements réglés";
                    document.getElementById('labelMySales').textContent    = "Commissions DA";

                    // ── Compute real agent stats ──
                    const allOrdersA = JSON.parse(localStorage.getItem('userOrders') || '[]');
                    const paidOrders = allOrdersA.filter(o => o.paymentStatus === 'paid');
                    const totalComm  = paidOrders.reduce((sum, o) => sum + (parseFloat(o.total || 0) - 300) * 0.05, 0);

                    const elPaid = document.getElementById('countMyProducts');
                    const elComm = document.getElementById('countMySales');
                    if (elPaid) elPaid.textContent = paidOrders.length;
                    if (elComm) elComm.textContent = Math.round(totalComm).toLocaleString();

                    const agentMenu = document.getElementById('agentQuickAccess');
                    const producerSec = document.getElementById('producerActionsSection');
                    if (agentMenu) agentMenu.style.display = 'block';
                    if (producerSec) producerSec.style.display = 'none';

                    // Change icon to wallet
                    const avatarElA = document.querySelector('#vendorDashboard .user-avatar i');
                    if (avatarElA) {
                        avatarElA.className = 'fa-solid fa-wallet';
                        avatarElA.style.color = '#2563eb';
                    }
                }
            } else {
                // Standard Producer behavior
                renderVendorProducts();
            }

            if (user.hasCert || user.hasPermitDoc) {
                document.getElementById('verifiedBadge').style.display = 'inline-block';
            }
        }
    }
});
