document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const localTranslations = {
        fr: {
            "login-title": "Espace Client",
            "email-placeholder": "Email",
            "password-placeholder": "Mot de passe",
            "confirm-password-placeholder": "Confirmer le mot de passe",
            "password-error": "Les mots de passe ne correspondent pas !",
            "forgot-password": "Mot de passe oublié ?",
            "forgot-pass-title": "Mot de passe oublié",
            "btn-login": "Se connecter",
            "switch-register": "Créer un nouveau compte",
            "register-title": "Créer un compte",
            "name-placeholder": "Nom complet",
            "phone-placeholder": "Numéro de téléphone",
            "location-placeholder": "Localisation (Wilaya)",
            "btn-register": "Créer un compte",
            "switch-login": "Déjà un compte ? Se connecter",
            "register-success-title": "Compte créé !",
            "register-success-desc": "Bienvenue chez NutriScope. Un email de confirmation a été envoyé à ",
            "btn-back": "Retour à l'accueil"
        },
        en: {
            "login-title": "Client Area",
            "email-placeholder": "Email",
            "password-placeholder": "Password",
            "confirm-password-placeholder": "Confirm Password",
            "password-error": "Passwords do not match!",
            "forgot-password": "Forgot password?",
            "forgot-pass-title": "Forgot password",
            "btn-login": "Log in",
            "switch-register": "Create new account",
            "register-title": "Create Account",
            "name-placeholder": "Full Name",
            "phone-placeholder": "Phone Number",
            "location-placeholder": "Location (State)",
            "btn-register": "Create an account",
            "switch-login": "Already have an account? Log in",
            "register-success-title": "Account Created!",
            "register-success-desc": "Welcome to NutriScope. A confirmation email has been sent to ",
            "btn-back": "Back to Home"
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
                    // Preserve icons
                    const icon = el.querySelector('i');
                    if (icon) {
                        el.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE) {
                                node.textContent = localTranslations[lang][key];
                            }
                        });
                    } else {
                        el.textContent = localTranslations[lang][key];
                    }
                }
            }
        });
    }

    applyLocalTranslations(currentLang);

    // Initial check for logged in user
    function checkUserStatus() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const dashboard = document.getElementById('clientDashboard');
        const title = document.getElementById('pageTitle');

        if (user && user.type === 'client') {
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'none';
            if (dashboard) {
                dashboard.style.display = 'block';
                document.getElementById('dashClientName').textContent = user.name;
                document.getElementById('dashClientEmail').textContent = user.email;
                
                // --- Update Stats ---
                const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
                const userOrders = allOrders.filter(o => o.userId === (user.email || user.username));
                const orderCount = document.getElementById('dashOrderCount');
                if (orderCount) orderCount.textContent = userOrders.length;
            }
            if (title) title.textContent = localStorage.getItem('preferred-lang') === 'en' ? 'My Dashboard' : 'Mon Tableau de Bord';
        }
    }

    checkUserStatus();

    // --- Form Switching ---
    window.showRegister = function () {
        document.getElementById("loginForm").style.display = "none";
        document.getElementById("registerForm").style.display = "block";
        const title = document.getElementById('pageTitle');
        title.setAttribute('data-i18n', 'register-title');
        title.textContent = localStorage.getItem('preferred-lang') === 'en' ? 'Create Account' : 'Créer un compte';
    };

    window.showLogin = function () {
        document.getElementById("registerForm").style.display = "none";
        document.getElementById("loginForm").style.display = "block";
        const title = document.getElementById('pageTitle');
        title.setAttribute('data-i18n', 'login-title');
        title.textContent = localStorage.getItem('preferred-lang') === 'en' ? 'Client Area' : 'Espace Client';
    };

    window.logout = function() {
        localStorage.removeItem('currentUser');
        location.reload();
    };

    // --- Registration Logic (Disabled to prevent conflict with live database in account.js) ---
    /*
    const regForm = document.getElementById('regClientForm');
    if (regForm) {
        regForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const p1 = document.getElementById('regPassword');
            const p2 = document.getElementById('regConfirmPassword');
            const err = document.getElementById('passError');
            
            if (p1.value !== p2.value) {
                err.style.display = 'block';
                return;
            } else {
                err.style.display = 'none';
            }

            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;

            // Save for visual feedback in success message
            document.getElementById('sentEmailAddress').textContent = email;

            // Save to session simulation
            localStorage.setItem('currentUser', JSON.stringify({
                name: name,
                type: 'client',
                email: email
            }));

            regForm.style.display = 'none';
            const switchBtn = document.getElementById('loginSwitchBtn');
            if (switchBtn) switchBtn.style.display = 'none';
            const successDiv = document.getElementById('registerSuccess');
            if (successDiv) successDiv.style.display = 'block';
            
            // Notification
            if (window.showNotification) {
                window.showNotification(localStorage.getItem('preferred-lang') === 'en' ? 'Account created successfully!' : 'Compte créé avec succès !');
            }
        });
    }
    */

    // --- Login Logic Simulation (Disabled to prevent conflict with live database in account.js) ---
    /*
    const loginFormEl = document.querySelector('#loginForm form');
    if (loginFormEl) {
        loginFormEl.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            // Simulated login
            localStorage.setItem('currentUser', JSON.stringify({
                name: email.split('@')[0],
                type: 'client',
                email: email
            }));
            location.reload();
        });
    }
    */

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
                if (wilayas[i].toUpperCase().includes(val.toUpperCase())) {
                    hasMatches = true;
                    const itemArea = document.createElement("DIV");
                    itemArea.style.padding = "12px 15px";
                    itemArea.style.cursor = "pointer";
                    itemArea.style.borderBottom = "1px solid #eee";
                    itemArea.style.color = "var(--dark)";
                    itemArea.style.transition = "background 0.2s";

                    itemArea.addEventListener("mouseover", () => itemArea.style.background = "#f5f7f2");
                    itemArea.addEventListener("mouseout", () => itemArea.style.background = "transparent");

                    const regex = new RegExp(`(${val})`, "gi");
                    itemArea.innerHTML = wilayas[i].replace(regex, "<strong style='color:var(--primary);'>$1</strong>");

                    itemArea.addEventListener("click", function () {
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

    // --- Forgot Password Logic ---
    let currentResetMethod = 'email';

    window.closeForgotModal = function() {
        const modal = document.getElementById('forgotPassModal');
        if (modal) modal.style.display = 'none';
        resetModalSteps();
    };

    window.selectResetMethod = function(method) {
        currentResetMethod = method;
        const btnEmail = document.getElementById('btnMethodEmail');
        const btnSms = document.getElementById('btnMethodSms');
        const input = document.getElementById('resetMethodInput');

        if (method === 'email') {
            if (btnEmail) btnEmail.classList.add('active');
            if (btnSms) btnSms.classList.remove('active');
            if (input) {
                input.placeholder = localStorage.getItem('preferred-lang') === 'en' ? 'Your email' : 'Votre email';
                input.type = 'email';
            }
        } else {
            if (btnSms) btnSms.classList.add('active');
            if (btnEmail) btnEmail.classList.remove('active');
            if (input) {
                input.placeholder = localStorage.getItem('preferred-lang') === 'en' ? 'Your phone' : 'Votre numéro';
                input.type = 'tel';
            }
        }
    };

    window.sendResetCode = function() {
        const val = document.getElementById('resetMethodInput').value;
        if (!val) return;
        document.getElementById('sentTargetDisplay').textContent = val;
        document.getElementById('step1').style.display = 'none';
        document.getElementById('step2').style.display = 'block';
    };

    window.moveCodeFocus = function(current, nextId) {
        if (current.value && document.getElementById(nextId)) {
            document.getElementById(nextId).focus();
        }
    };

    window.verifyResetCode = function() {
        document.getElementById('step2').style.display = 'none';
        document.getElementById('step3').style.display = 'block';
    };

    window.backToStep1 = function() {
        document.getElementById('step2').style.display = 'none';
        document.getElementById('step1').style.display = 'block';
    };

    function resetModalSteps() {
        const s1 = document.getElementById('step1');
        const s2 = document.getElementById('step2');
        const s3 = document.getElementById('step3');
        if (s1) s1.style.display = 'block';
        if (s2) s2.style.display = 'none';
        if (s3) s3.style.display = 'none';
    }

});
