document.addEventListener('DOMContentLoaded', () => {
    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const container = document.getElementById('cartItemsContainer');
        const emptyMsg = document.getElementById('emptyCartMsg');
        const contentDiv = document.getElementById('cartContent');

        if (cart.length === 0) {
            emptyMsg.style.display = 'block';
            contentDiv.style.display = 'none';
            return;
        }

        emptyMsg.style.display = 'none';
        contentDiv.style.display = 'grid';
        container.innerHTML = '';

        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const itemHTML = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">${item.price.toLocaleString()} DZD</div>
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateQuantity(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
                        </div>
                    </div>
                    <button class="remove-btn" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            container.innerHTML += itemHTML;
        });

        document.getElementById('summarySubtotal').textContent = subtotal.toLocaleString() + ' DZD';
        document.getElementById('summaryTotal').textContent = subtotal.toLocaleString() + ' DZD';
    }

    // Make functions available globally for onclick handlers
    window.updateQuantity = function (index, change) {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            // Update global count using script.js function if available, else manual reload
            if (typeof updateCartCount === 'function') updateCartCount();
            else location.reload();
            renderCart();
        }
    };

    window.removeItem = function (index) {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        if (typeof updateCartCount === 'function') updateCartCount();
        else location.reload();
        renderCart();
    };

    // Initial render
    renderCart();

    // Translations specifically for this page
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const pageTranslations = {
        fr: {
            "cart-page-title": "Mon Panier",
            "cart-empty-text": "Votre panier est actuellement vide.",
            "btn-continue-shopping": "Continuer mes achats",
            "summary-title": "Résumé de la commande",
            "summary-subtotal": "Sous-total",
            "summary-shipping": "Livraison",
            "summary-calc-checkout": "Calculé à l'étape suivante",
            "summary-total": "Total",
            "btn-checkout": "Procéder au paiement",
            "checkout-header": "Finaliser la commande",
            "label-fullname": "Nom complet",
            "label-phone": "Numéro de téléphone",
            "label-address": "Adresse de livraison",
            "label-wilaya": "Wilaya",
            "checkout-payment-method": "Méthode de paiement",
            "pay-cod-title": "Paiement à la livraison",
            "pay-cod-desc": "Payez en espèces à réception",
            "pay-ccp-title": "Virement CCP / BaridiMob",
            "pay-ccp-desc": "Virement postal sécurisé",
            "ccp-instructions": "Veuillez effectuer le virement puis envoyer le reçu via WhatsApp à notre numéro de contact.",
            "btn-confirm-order": "Confirmer la commande"
        },
        en: {
            "cart-page-title": "My Cart",
            "cart-empty-text": "Your cart is currently empty.",
            "btn-continue-shopping": "Continue Shopping",
            "summary-title": "Order Summary",
            "summary-subtotal": "Subtotal",
            "summary-shipping": "Shipping",
            "summary-calc-checkout": "Calculated at next step",
            "summary-total": "Total",
            "btn-checkout": "Proceed to Checkout",
            "checkout-header": "Complete your order",
            "label-fullname": "Full Name",
            "label-phone": "Phone Number",
            "label-address": "Shipping Address",
            "label-wilaya": "Province/State",
            "checkout-payment-method": "Payment Method",
            "pay-cod-title": "Cash on Delivery",
            "pay-cod-desc": "Pay in cash upon receipt",
            "pay-ccp-title": "CCP / BaridiMob Transfer",
            "pay-ccp-desc": "Secure postal transfer",
            "ccp-instructions": "Please make the transfer and send the receipt via WhatsApp to our contact number.",
            "btn-confirm-order": "Confirm Order"
        }
    };

    function applyPageTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (pageTranslations[lang] && pageTranslations[lang][key]) {
                el.textContent = pageTranslations[lang][key];
            }
        });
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

    // Checkout Logic
    const showCheckoutBtn = document.getElementById('showCheckoutBtn');
    const checkoutSection = document.getElementById('checkoutSection');

    if (showCheckoutBtn) {
        showCheckoutBtn.addEventListener('click', () => {
            checkoutSection.style.display = 'block';
            showCheckoutBtn.style.display = 'none'; // Optional: hide to prevent double clicks
            checkoutSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    window.selectPaymentMethod = function (method, element) {
        document.querySelectorAll('.payment-method-card').forEach(card => card.classList.remove('selected'));
        element.classList.add('selected');

        if (method === 'ccp') {
            document.getElementById('ccpDetails').style.display = 'block';
        } else {
            document.getElementById('ccpDetails').style.display = 'none';
        }
    };

    window.confirmOrder = function () {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        
        if (cart.length > 0 && user) {
            // Save to order history for review verification
            const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            const newOrder = {
                orderId: 'NS-' + Math.floor(Math.random() * 90000 + 10000),
                userId: user.email || user.username, // Unique identifier
                items: cart.map(item => ({ 
                    name: item.name, 
                    price: item.price,
                    // Note: Here we'd ideally have IDs, for now we match by name since our details are static
                    id: item.id // Ensure this exists or matches
                })),
                date: new Date().toISOString()
            };
            userOrders.push(newOrder);
            localStorage.setItem('userOrders', JSON.stringify(userOrders));
            
            // Clear cart
            localStorage.removeItem('cart');
            if (typeof updateCartCount === 'function') updateCartCount();
        }

        checkoutSection.innerHTML = `
            <div class="order-success-premium" style="text-align: center; padding: 60px 20px; animation: fadeInUp 0.8s ease-out forwards;">
                <div class="success-icon-wrapper" style="width: 100px; height: 100px; background: #f9fbf2; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 30px; border: 2px solid var(--primary); box-shadow: 0 10px 20px rgba(82, 99, 21, 0.1);">
                    <i class="fa-solid fa-check" style="color: var(--primary); font-size: 3rem;"></i>
                </div>
                
                <h3 style="font-family: 'Playfair Display', serif; font-size: 2.5rem; color: var(--dark); margin-bottom: 15px;">
                    ${lang === 'en' ? 'Your Order is Confirmed!' : 'Votre Commande est Confirmée !'}
                </h3>
                
                <p style="color: var(--text-light); font-size: 1.2rem; max-width: 500px; margin: 0 auto 40px; line-height: 1.6;">
                    ${lang === 'en' ? 'Thank you for choosing our artisanal treasures. We will prepare your package with care and contact you shortly for delivery.' : 'Merci de faire confiance à nos trésors artisanaux. Nous préparons votre colis avec soin et vous contacterons très bientôt pour la livraison.'}
                </p>
                
                <div class="success-footer" style="display: flex; flex-direction: column; gap: 15px; align-items: center;">
                    <a href="shop.html" class="continue-shopping-btn" style="padding: 15px 40px; background: var(--primary); color: white; text-decoration: none; border-radius: 30px; font-weight: 700; font-size: 1.1rem; box-shadow: 0 5px 15px rgba(82, 99, 21, 0.3); transition: transform 0.3s ease;">
                        <i class="fa-solid fa-arrow-left"></i> ${lang === 'en' ? 'Back to Shop' : 'Retour à la boutique'}
                    </a>
                    <span style="color: #999; font-size: 0.9rem;">Commande N°${Math.floor(Math.random() * 90000) + 10000}</span>
                </div>
            </div>
        `;
        document.getElementById('cartContent').style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
});
