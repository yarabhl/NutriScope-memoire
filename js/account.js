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
    window.handleLogin = async function(e, role) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value.trim().toLowerCase();
        const passwordInput = e.target.querySelector('input[type="password"]');
        const password = passwordInput ? passwordInput.value : '';

        if (!validateEmail(email)) {
            window.showNotification("Email invalide !", "error");
            return;
        }

        try {
            const response = await fetch('http://127.0.0.1:8080/api/auth/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email, password: password })
            });

            if (!response.ok) {
                throw new Error('Identifiants incorrects ou erreur serveur.');
            }

            const data = await response.json();
            
            // Store tokens securely
            localStorage.setItem('accessToken', data.access);
            localStorage.setItem('refreshToken', data.refresh);

            // Fetch current user details
            const userResponse = await fetch('http://127.0.0.1:8080/api/auth/me/', {
                headers: {
                    'Authorization': 'Bearer ' + data.access
                }
            });
            
            if (userResponse.ok) {
                const userData = await userResponse.json();
                const user = {
                    name: userData.username,
                    email: userData.email,
                    type: userData.role || role,
                    location: userData.wilaya,
                    phone: userData.phone
                };
                localStorage.setItem('currentUser', JSON.stringify(user));
                localStorage.setItem('userRole', user.type);
            } else {
                // Fallback if profile fetch fails
                const user = {
                    name: email.split('@')[0],
                    email: email,
                    type: role
                };
                localStorage.setItem('currentUser', JSON.stringify(user));
                localStorage.setItem('userRole', role);
            }

            window.showNotification(role === 'client' ? "Bienvenue !" : "Connexion réussie !");
            setTimeout(() => {
                const finalRole = localStorage.getItem('userRole') || role;
                if (finalRole === 'logistics') {
                    window.location.href = 'logistics.html';
                } else if (finalRole === 'warehouse') {
                    window.location.href = 'warehouse.html';
                } else if (finalRole === 'delivery') {
                    window.location.href = 'deliveries.html';
                } else if (finalRole === 'agent') {
                    window.location.href = 'agent-dashboard.html';
                } else {
                    location.reload();
                }
            }, 500);

        } catch (error) {
            window.showNotification(error.message, "error");
        }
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
        form.onsubmit = async function(e) {
            e.preventDefault();
            clearFieldErrors(formId);

            const nameInput = form.querySelector('input[placeholder*="Nom"], input[id*="Name"], input[id*="Agency"]');
            const emailInput = form.querySelector('input[type="email"]');
            const phoneInput = form.querySelector('input[type="tel"]');
            const passInput = form.querySelector('input[id*="Pass"]:not([id*="Confirm"])');
            const confirmPassInput = form.querySelector('input[id*="ConfirmPass"]');
            const wilayaInput = document.getElementById(role + 'WilayaInput');

            const name = nameInput?.value;
            const email = emailInput?.value ? emailInput.value.trim().toLowerCase() : '';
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
            if (wilayaInput && !wilayaInput.value) {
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

            const location = wilayaInput ? wilayaInput.value : '23 - Annaba';

            const userData = {
                email: email,
                password: pass,
                role: role,
                username: email,
                phone: phone || '',
                wilaya: location || '',
                producer_name: role === 'producer' ? (name || '') : ''
            };

            try {
                const response = await fetch('http://127.0.0.1:8080/api/auth/register/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(userData)
                });

                if (!response.ok) {
                    let errMsg = 'Erreur lors de l\'inscription.';
                    const contentType = response.headers.get('content-type');
                    if (contentType && contentType.includes('application/json')) {
                        const errData = await response.json();
                        if (errData.email) {
                            errMsg = 'Cet email est déjà utilisé.';
                        } else {
                            const firstErr = Object.values(errData)[0];
                            if (firstErr) {
                                errMsg = Array.isArray(firstErr) ? firstErr[0] : firstErr;
                            }
                        }
                    } else {
                        errMsg = 'Cet email est déjà utilisé ou le serveur a rencontré un problème.';
                    }
                    throw new Error(errMsg);
                }

                // Automatic Login
                const loginRes = await fetch('http://127.0.0.1:8080/api/auth/login/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email: email, password: pass })
                });

                if (loginRes.ok) {
                    const data = await loginRes.json();
                    localStorage.setItem('accessToken', data.access);
                    localStorage.setItem('refreshToken', data.refresh);

                    // Fetch profile details
                    const userResponse = await fetch('http://127.0.0.1:8080/api/auth/me/', {
                        headers: {
                            'Authorization': 'Bearer ' + data.access
                        }
                    });
                    
                    if (userResponse.ok) {
                        const userData = await userResponse.json();
                        const user = {
                            name: userData.username,
                            email: userData.email,
                            type: userData.role || role,
                            location: userData.wilaya,
                            phone: userData.phone
                        };
                        localStorage.setItem('currentUser', JSON.stringify(user));
                        localStorage.setItem('userRole', user.type);
                    } else {
                        const user = {
                            name: email.split('@')[0],
                            email: email,
                            type: role
                        };
                        localStorage.setItem('currentUser', JSON.stringify(user));
                        localStorage.setItem('userRole', role);
                    }

                    window.showNotification("Inscription et connexion réussies !");
                    setTimeout(() => {
                        const finalRole = localStorage.getItem('userRole') || role;
                        if (finalRole === 'logistics') {
                            window.location.href = 'logistics.html';
                        } else if (finalRole === 'warehouse') {
                            window.location.href = 'warehouse.html';
                        } else if (finalRole === 'delivery') {
                            window.location.href = 'deliveries.html';
                        } else if (finalRole === 'agent') {
                            window.location.href = 'agent-dashboard.html';
                        } else {
                            location.reload();
                        }
                    }, 500);
                } else {
                    window.showNotification("Inscription réussie ! Veuillez vous connecter.");
                    setTimeout(() => toggleForm(role + 'Login'), 1500);
                }
            } catch (error) {
                window.showNotification(error.message, "error");
            }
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
    // --- Vendor Dashboard Products ---
    async function renderVendorProducts() {
        const grid = document.getElementById('vendorProductsGrid');
        if (!grid) return;

        const token = localStorage.getItem('accessToken');
        if (!token) {
            grid.innerHTML = '<p class="empty-msg">Veuillez vous reconnecter.</p>';
            return;
        }

        try {
            const response = await fetch('http://127.0.0.1:8080/api/products/?producer=me', {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });

            if (!response.ok) throw new Error('Erreur de chargement de l\'API');

            const products = await response.json();

            if (products.length === 0) {
                grid.innerHTML = '<p class="empty-msg">Aucun produit publié.</p>';
                document.getElementById('countMyProducts').textContent = '0';
                return;
            }

            document.getElementById('countMyProducts').textContent = products.length;
            grid.innerHTML = products.map(p => `
                <div class="mini-product-card">
                    <img src="${p.image_url}" alt="${p.name_fr}">
                    <div class="mini-info">
                        <h4>${p.name_fr}</h4>
                        <p>${p.price} DZD</p>
                        <span class="badge ${p.certificate_url ? 'certified' : ''}">${p.certificate_url ? 'Vérifié' : 'En attente'}</span>
                    </div>
                    <button class="delete-product-btn" onclick="deleteUserProduct('${p.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `).join('');
        } catch (error) {
            console.error(error);
            grid.innerHTML = '<p class="empty-msg">Erreur de chargement de vos produits.</p>';
        }
    }

    window.deleteUserProduct = async function(id) {
        if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
            const token = localStorage.getItem('accessToken');
            try {
                const response = await fetch(`http://127.0.0.1:8080/api/products/${id}/`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': 'Bearer ' + token
                    }
                });
                if (response.ok || response.status === 204) {
                    renderVendorProducts();
                    window.showNotification('Produit supprimé.');
                } else {
                    alert('Erreur lors de la suppression. Vous n\'avez peut-être pas les droits.');
                }
            } catch (err) {
                console.error(err);
            }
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
    const initSession = async () => {
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const accessToken = localStorage.getItem('accessToken');
        
        if (user && accessToken) {
            try {
                // Secure server validation
                const response = await fetch('http://127.0.0.1:8080/api/auth/me/', {
                    headers: {
                        'Authorization': 'Bearer ' + accessToken
                    }
                });
                
                if (response.ok) {
                    // Valid backend-authenticated session
                    document.getElementById('roleSelectionScreen').style.display = 'none';
                    document.getElementById('backToRoleSelection').style.display = 'none';
                    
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
                            
                            if (user.type === 'warehouse') {
                                // ── Magasinier API Dashboard ──
                                if (sectionTitle) sectionTitle.textContent = "Commandes à préparer";
                                document.getElementById('labelMyProducts').textContent = "Commandes (Payées)";
                                document.getElementById('labelMySales').textContent = "";
                                if (grid) grid.style.display = 'grid';
                                loadRoleDashboard('warehouse');

                            } else if (user.type === 'logistics') {
                                // ── Logistique API Dashboard ──
                                if (sectionTitle) sectionTitle.textContent = "Centre Logistique";
                                document.getElementById('labelMyProducts').textContent = "À Expédier";
                                document.getElementById('labelMySales').textContent = "";
                                if (grid) grid.style.display = 'grid';
                                
                                const logiMenu = document.getElementById('logiQuickAccess');
                                const producerSec = document.getElementById('producerActionsSection');
                                if (logiMenu) logiMenu.style.display = 'block';
                                if (producerSec) producerSec.style.display = 'none';

                                const avatarElL = document.querySelector('#vendorDashboard .user-avatar i');
                                if (avatarElL) { avatarElL.className = 'fa-solid fa-network-wired'; avatarElL.style.color = '#1e3a5f'; }
                                
                                loadRoleDashboard('logistics');

                            } else if (user.type === 'delivery') {
                                // ── Livreur API Dashboard ──
                                if (sectionTitle) sectionTitle.textContent = "Courses Assignées";
                                document.getElementById('labelMyProducts').textContent = "Livraisons (Actives/Terminées)";
                                document.getElementById('labelMySales').textContent = "";
                                if (grid) grid.style.display = 'grid';

                                const deliveryMenu = document.getElementById('deliveryQuickAccess');
                                const producerSection = document.getElementById('producerActionsSection');
                                if (deliveryMenu) deliveryMenu.style.display = 'block';
                                if (producerSection) producerSection.style.display = 'none';

                                const avatarEl = document.querySelector('#vendorDashboard .user-avatar i');
                                if (avatarEl) { avatarEl.className = 'fa-solid fa-truck-fast'; avatarEl.style.color = '#526315'; }

                                loadRoleDashboard('delivery');

                            } else if (user.type === 'agent') {
                                // ── Agent Financier API Dashboard ──
                                if (sectionTitle) sectionTitle.textContent = "Gestion Financière";
                                document.getElementById('labelMyProducts').textContent = "Paiements validés";
                                document.getElementById('labelMySales').textContent = "";
                                if (grid) grid.style.display = 'grid';

                                const agentMenu = document.getElementById('agentQuickAccess');
                                const producerSec = document.getElementById('producerActionsSection');
                                if (agentMenu) agentMenu.style.display = 'block';
                                if (producerSec) producerSec.style.display = 'none';

                                const avatarElA = document.querySelector('#vendorDashboard .user-avatar i');
                                if (avatarElA) { avatarElA.className = 'fa-solid fa-wallet'; avatarElA.style.color = '#2563eb'; }

                                loadRoleDashboard('agent');
                            }
                        } else {
                            // Standard Producer behavior
                            renderVendorProducts();
                        }

                        if (user.hasCert || user.hasPermitDoc) {
                            document.getElementById('verifiedBadge').style.display = 'inline-block';
                        }
                    }
                    return;
                }
            } catch (err) {
                console.error("Verification error:", err);
            }
        }
        
        // Session invalid or offline: clear and show role selection
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        const screen = document.getElementById('roleSelectionScreen');
        if (screen) screen.style.display = 'block';
    };
    initSession();

    // --- Dynamic API Dashboards ---
    async function loadRoleDashboard(userType) {
        const token = localStorage.getItem('accessToken');
        if(!token) return;
        try {
            const response = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: { 'Authorization': 'Bearer ' + token }
            });
            if(!response.ok) return;
            const orders = await response.json();
            
            const grid = document.getElementById('vendorProductsGrid');
            if(!grid) return;
            
            const countEl = document.getElementById('countMyProducts');
            if(countEl) countEl.textContent = orders.length;

            if (orders.length === 0) {
                grid.innerHTML = '<p class="empty-msg" style="grid-column: 1 / -1;">Aucune commande pour le moment.</p>';
                return;
            }
            
            if(userType === 'warehouse') {
                grid.innerHTML = orders.map(o => `
                    <div class="mini-product-card" style="padding:15px; text-align:left; display:block;">
                        <h4>Commande #${o.id}</h4>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Date: ${new Date(o.created_at).toLocaleDateString()}</p>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Articles: ${o.items.length}</p>
                        <p style="margin:5px 0;">Statut: <span class="badge" style="background:#f59e0b;color:white;">${o.status}</span></p>
                        <button onclick="updateOrderStatus(${o.id}, 'warehouse')" class="checkout-btn" style="width:100%; margin-top:15px; background:#16a34a; padding:10px; font-size:0.9rem;">✅ Confirmer Préparation</button>
                    </div>
                `).join('');
            } else if (userType === 'logistics') {
                grid.innerHTML = orders.map(o => `
                    <div class="mini-product-card" style="padding:15px; text-align:left; display:block;">
                        <h4>Commande #${o.id}</h4>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Lieu: ${o.delivery_address}</p>
                        <p style="margin:5px 0;">Statut: <span class="badge" style="background:#3b82f6;color:white;">En Entrepôt</span></p>
                        <button onclick="updateOrderStatus(${o.id}, 'logistics')" class="checkout-btn" style="width:100%; margin-top:15px; background:#1e3a5f; padding:10px; font-size:0.9rem;">🚚 Assigner et Expédier</button>
                    </div>
                `).join('');
            } else if (userType === 'delivery') {
                grid.innerHTML = orders.map(o => `
                    <div class="mini-product-card" style="padding:15px; text-align:left; display:block;">
                        <h4>Commande #${o.id}</h4>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Adresse: ${o.delivery_address}</p>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Tél: ${o.delivery_phone}</p>
                        <p style="margin:5px 0;">Statut: <span class="badge ${o.status === 'delivered' ? 'certified' : ''}">${o.status}</span></p>
                        ${o.status !== 'delivered' ? `<button onclick="updateOrderStatus(${o.id}, 'delivered')" class="checkout-btn" style="width:100%; margin-top:15px; background:#166534; padding:10px; font-size:0.9rem;">📦 Confirmer Livraison</button>` : ''}
                    </div>
                `).join('');
            } else if (userType === 'agent') {
                grid.innerHTML = orders.map(o => `
                    <div class="mini-product-card" style="padding:15px; text-align:left; display:block;">
                        <h4>Commande #${o.id}</h4>
                        <p style="margin:5px 0; color:#666; font-size:0.9rem;">Total: ${o.total_price} DZD</p>
                        <p style="margin:5px 0;">Statut: <span class="badge certified">Livrée</span></p>
                        <button class="checkout-btn" style="width:100%; margin-top:15px; background:#2563eb; padding:10px; font-size:0.9rem;">💸 Transférer au Producteur</button>
                    </div>
                `).join('');
            }
        } catch(e) { console.error(e); }
    }

    window.updateOrderStatus = async function(orderId, newStatus) {
        const token = localStorage.getItem('accessToken');
        if(!confirm("Confirmer la mise à jour du statut de cette commande ?")) return;
        try {
            const res = await fetch(`http://127.0.0.1:8080/api/orders/${orderId}/status/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({ status: newStatus })
            });
            if(res.ok) {
                window.showNotification("Statut mis à jour avec succès !");
                const user = JSON.parse(localStorage.getItem('currentUser'));
                loadRoleDashboard(user.type); // Refresh
            } else {
                const err = await res.json();
                alert(err.error || "Erreur lors de la mise à jour.");
            }
        } catch(e) { console.error(e); }
    };

});
