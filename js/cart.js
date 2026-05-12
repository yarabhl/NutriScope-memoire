document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Path Migration (Local Assets) ---
    function migrateCartPaths() {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        let updated = false;
        cart = cart.map(item => {
            if (!item.image || item.image.includes('http') || item.image.includes('lamiellee') || item.image.includes('unsplash')) {
                const name = (item.name || '').toLowerCase();
                let newImg = null;
                if (name.includes('harmel')) newImg = 'assets/images/miel_harmel.png';
                else if (name.includes('thym')) newImg = 'assets/images/miel_thym.png';
                else if (name.includes('olive')) newImg = 'assets/images/huile_olive_kabylie.png';
                else if (name.includes('datte')) newImg = 'assets/images/dattes_deglet_nour.png';
                else if (name.includes('couscous')) newImg = 'assets/images/couscous_artisanal.png';

                if (newImg && item.image !== newImg) {
                    item.image = newImg;
                    updated = true;
                }
            }
            return item;
        });
        if (updated) {
            localStorage.setItem('cart', JSON.stringify(cart));
            console.log("NutriScope: Cart paths migrated to local assets.");
        }
    }
    migrateCartPaths();

    // --- 2. Shipping & Tax Logic ---
    const getShippingCost = (wilaya) => {
        if (!wilaya) return 0;
        const code = parseInt(wilaya.substring(0, 2));
        if (code === 16) return 400; // Alger
        if ([9, 35, 42].includes(code)) return 500; // Proximité (Blida, Tipaza, Boumerdes)
        if ([1, 8, 11, 33, 37, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58].includes(code)) return 1200; // Grand Sud
        return 700; // Autres (Nord / Hauts Plateaux)
    };

    function updateSummary() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const checkedBoxes = document.querySelectorAll('.item-checkbox input:checked');
        let productsTotal = 0;
        let itemCount = 0;

        checkedBoxes.forEach(cb => {
            const match = cb.getAttribute('onchange').match(/\d+/);
            const index = match ? parseInt(match[0]) : -1;
            if (index !== -1 && cart[index]) {
                productsTotal += (cart[index].price * cart[index].quantity);
                itemCount += cart[index].quantity;
            }
        });

        const wilayaSelect = document.getElementById('orderWilaya');
        const selectedWilaya = wilayaSelect ? wilayaSelect.value : "";
        const shippingCost = getShippingCost(selectedWilaya);
        const finalTotal = productsTotal + shippingCost;

        // --- Update Form Shipping Info ---
        const shippingInfo = document.getElementById('wilayaShippingInfo');
        const formPrice = document.getElementById('formShippingPrice');
        if (shippingInfo && formPrice) {
            if (shippingCost > 0) {
                shippingInfo.style.display = 'block';
                formPrice.textContent = shippingCost.toLocaleString();
            } else {
                shippingInfo.style.display = 'none';
            }
        }

        // --- Update Breakdown Box ---
        const breakdownEl = document.getElementById('checkoutBreakdown');
        if (breakdownEl && itemCount > 0) {
            const lang = localStorage.getItem('preferred-lang') || 'fr';
            breakdownEl.style.display = 'block';
            if (lang === 'ar') {
                breakdownEl.innerHTML = `
                    <div style="font-size: 0.95rem; line-height: 1.6;">
                        <strong>تفاصيل الطلب:</strong><br>
                        • المنتجات (${itemCount}): ${productsTotal.toLocaleString()} دج<br>
                        • التوصيل: ${shippingCost > 0 ? shippingCost.toLocaleString() + ' دج' : (selectedWilaya ? 'مجاني' : 'يُحدد بعد اختيار الولاية')}<br>
                        <hr style="margin: 8px 0; border: none; border-top: 1px solid #ddd;">
                        <strong>الإجمالي: ${finalTotal.toLocaleString()} دج</strong>
                    </div>
                `;
            } else {
                breakdownEl.innerHTML = `
                    <div style="font-size: 0.95rem; line-height: 1.6;">
                        <strong>Récapitulatif :</strong><br>
                        • Produits (${itemCount} articles) : ${productsTotal.toLocaleString()} DZD<br>
                        • Livraison : ${shippingCost > 0 ? shippingCost.toLocaleString() + ' DZD' : (selectedWilaya ? 'Gratuite' : 'Sélectionnez une wilaya')}<br>
                        <hr style="margin: 8px 0; border: none; border-top: 1px solid #ddd;">
                        <strong>Total Final : ${finalTotal.toLocaleString()} DZD</strong>
                    </div>
                `;
            }
        } else if (breakdownEl) {
            breakdownEl.style.display = 'none';
        }

        if (document.getElementById('summarySubtotalHT')) 
            document.getElementById('summarySubtotalHT').textContent = productsTotal.toLocaleString() + ' DZD';
        if (document.getElementById('summaryShipping')) 
            document.getElementById('summaryShipping').textContent = shippingCost.toLocaleString() + ' DZD';
        if (document.getElementById('summaryTotal')) 
            document.getElementById('summaryTotal').textContent = finalTotal.toLocaleString() + ' DZD';
    }

    // --- 3. Rendering ---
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
        contentDiv.style.display = 'flex';
        container.innerHTML = '';

        cart.forEach((item, index) => {
            container.innerHTML += `
                <div class="cart-item">
                    <div class="item-checkbox">
                        <input type="checkbox" checked onchange="toggleItemSelection(${index})">
                    </div>
                    <div class="item-img-container">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='assets/images/photo_miel_olive.png'">
                    </div>
                    <div class="cart-item-details">
                        <div class="item-header">
                            <h4 class="cart-item-title">${item.name}</h4>
                            <button class="remove-btn" onclick="removeItem(${index})"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="item-footer">
                            <div class="cart-item-price">${item.price.toLocaleString()} DZD</div>
                            <div class="quantity-controls">
                                <button class="qty-btn" onclick="updateQuantity(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
                                <span class="qty-value">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        updateSummary();
    }

    // --- 4. Global Actions ---
    window.updateQuantity = function (index, change) {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            if (window.updateCartCount) window.updateCartCount();
            renderCart();
        }
    };

    window.removeItem = function (index) {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        if (window.updateCartCount) window.updateCartCount();
        renderCart();
    };

    window.toggleSelectAll = function(isChecked) {
        document.querySelectorAll('.item-checkbox input').forEach(cb => cb.checked = isChecked);
        updateSummary();
    };

    window.toggleItemSelection = function(index) {
        const all = document.querySelectorAll('.item-checkbox input');
        const checked = document.querySelectorAll('.item-checkbox input:checked');
        const selectAllCb = document.getElementById('selectAllCheckbox');
        if (selectAllCb) selectAllCb.checked = (all.length === checked.length);
        updateSummary();
    };

    // --- 5. Checkout Persistence & Flow ---
    const showCheckoutBtn = document.getElementById('showCheckoutBtn');
    const checkoutSection = document.getElementById('checkoutSection');

    if (showCheckoutBtn) {
        showCheckoutBtn.addEventListener('click', () => {
            checkoutSection.style.display = 'block';
            showCheckoutBtn.style.display = 'none';
            // Populate Wilayas
            const wSelect = document.getElementById('orderWilaya');
            const wilayas = ["23 - Annaba"];
            if (wSelect && wSelect.options.length <= 1) {
                wilayas.forEach(w => {
                    const opt = document.createElement('option');
                    opt.value = opt.textContent = w;
                    wSelect.appendChild(opt);
                });
            }
            wSelect?.addEventListener('change', updateSummary);
            checkoutSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    window.selectPaymentMethod = function (method, element) {
        document.querySelectorAll('.payment-method-card').forEach(c => c.classList.remove('selected'));
        element.classList.add('selected');
        document.getElementById('ccpDetails').style.display = (method === 'ccp') ? 'block' : 'none';
    };

    window.closeConfirmModal = function() {
        document.getElementById('confirmModal').classList.remove('show');
    };

    window.closeTrackingModal = function() {
        document.getElementById('trackingServiceModal').classList.remove('show');
    };

    let currentOrderForTracking = null;

    window.confirmOrder = async function () {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const name = document.getElementById('orderFullname').value;
        const phone = document.getElementById('orderPhone').value;
        const address = document.getElementById('orderAddress').value;
        const wilaya = document.getElementById('orderWilaya').value;

        if (!name || !phone || !address || !wilaya) {
            alert(lang === 'ar' ? "يرجى ملء جميع الحقول" : "Veuillez remplir tous les champs.");
            return;
        }

        // --- Phone Validation (Algerian Format) ---
        const phoneRegex = /^(05|06|07)\d{8}$/;
        if (!phoneRegex.test(phone)) {
            alert(lang === 'ar' ? "رقم الهاتف غير صالح. يجب أن يبدأ بـ 05 أو 06 أو 07 ويتكون من 10 أرقام." : "Numéro de téléphone invalide. Il doit commencer par 05, 06 ou 07 et contenir exactement 10 chiffres.");
            return;
        }

        // --- PRO Address Validation (OpenStreetMap API) ---
        const confirmBtn = document.querySelector('.confirm-order-btn');
        const originalBtnText = confirmBtn.innerHTML;
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Vérification...`;

        try {
            const query = encodeURIComponent(`${address}, Algeria`);
            const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1&limit=1`);
            const data = await response.json();

            let isAnnaba = true; // Fallback to true if we want to be lenient, but user wants professional
            if (data && data.length > 0) {
                const result = data[0].address;
                const city = result.city || result.town || result.village || result.suburb || result.county || "";
                const state = result.state || "";
                const inAnnaba = (city.toLowerCase().includes('annaba') || state.toLowerCase().includes('annaba'));
                if (!inAnnaba) {
                    alert(lang === 'fr' ? "Erreur : Nous livrons uniquement dans la Wilaya d'Annaba." : "خطأ: نحن نقوم بالتوصيل في ولاية عنابة فقط.");
                    confirmBtn.disabled = false;
                    confirmBtn.innerHTML = originalBtnText;
                    return;
                }
            }
        } catch (error) {
            console.error("Geocoding error:", error);
        }

        confirmBtn.disabled = false;
        confirmBtn.innerHTML = originalBtnText;

        // --- Show Confirmation Modal ---
        const modal = document.getElementById('confirmModal');
        const modalBody = document.getElementById('confirmModalBody');
        const productsPrice = parseInt(document.getElementById('summarySubtotalHT').textContent.replace(/\D/g,'')) || 0;
        const shippingPrice = parseInt(document.getElementById('summaryShipping').textContent.replace(/\D/g,'')) || 0;
        const finalTotal = productsPrice + shippingPrice;
        const checkoutItems = document.querySelectorAll('.item-checkbox input:checked').length;

        modalBody.innerHTML = `
            <div class="confirm-summary" style="background: #f9fbf2; padding: 20px; border-radius: 12px; border: 1px solid var(--primary-light);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Produits (${checkoutItems} articles)</span>
                    <strong>${productsPrice.toLocaleString()} DZD</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Livraison (${wilaya})</span>
                    <strong>${shippingPrice.toLocaleString()} DZD</strong>
                </div>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
                <div style="display: flex; justify-content: space-between; font-size: 1.2rem; color: var(--primary);">
                    <strong>TOTAL À PAYER</strong>
                    <strong>${finalTotal.toLocaleString()} DZD</strong>
                </div>
            </div>
            <p style="margin-top: 20px; font-size: 0.9rem; color: #666; text-align: center;">Voulez-vous confirmer cet achat ?</p>
        `;

        modal.classList.add('show');
    };

    window.openTrackingService = function() {
        if (!currentOrderForTracking) return;
        
        const modal = document.getElementById('trackingServiceModal');
        const breakdown = document.getElementById('trackingPriceBreakdown');
        
        const productsPrice = currentOrderForTracking.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shippingPrice = currentOrderForTracking.shippingPrice || 0;
        const trackingFee = 200; 
        const total = productsPrice + shippingPrice + trackingFee;

        breakdown.innerHTML = `
            <div class="confirm-summary" style="background: #f0fdf4; padding: 20px; border-radius: 12px; border: 1px solid #dcfce7;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="color: #666;">Prix des produits</span>
                    <strong style="color: #333;">${productsPrice.toLocaleString()} DZD</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="color: #666;">Frais de livraison</span>
                    <strong style="color: #333;">${shippingPrice.toLocaleString()} DZD</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; color: #166534; font-weight: 600;">
                    <span>Service de suivi</span>
                    <strong>+ ${trackingFee.toLocaleString()} DZD</strong>
                </div>
                <hr style="border: none; border-top: 1px solid #dcfce7; margin: 12px 0;">
                <div style="display: flex; justify-content: space-between; font-size: 1.2rem; color: #166534; font-weight: 800;">
                    <span>TOTAL FINAL</span>
                    <span>${total.toLocaleString()} DZD</span>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
    };

    window.confirmTrackingService = function() {
        if (!currentOrderForTracking) return;
        
        const trackingCode = 'NS-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000);
        
        // Update order in storage
        const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const orderIdx = userOrders.findIndex(o => o.orderId === currentOrderForTracking.orderId);
        
        if (orderIdx !== -1) {
            userOrders[orderIdx].trackingCode = trackingCode;
            userOrders[orderIdx].orderId = trackingCode; // Replace internal ID with tracking ID
            userOrders[orderIdx].total += 200; // Add fee
            localStorage.setItem('userOrders', JSON.stringify(userOrders));
            
            // Update success UI
            const successContainer = document.querySelector('.order-success-premium');
            if (successContainer) {
                successContainer.innerHTML = `
                    <div style="width: 80px; height: 80px; background: #f0fdf4; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; border: 2px solid #166534;">
                        <i class="fa-solid fa-map-location-dot" style="color: #166534; font-size: 2rem;"></i>
                    </div>
                    <h3 style="font-size: 1.8rem; margin-bottom: 20px; color: #166534;">Suivi Activé !</h3>
                    <div style="background: #f0fdf4; padding: 25px; border-radius: 12px; border: 1px solid #dcfce7; margin-bottom: 30px;">
                        <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">Votre code de suivi unique :</p>
                        <h2 style="color: #166534; font-family: monospace; letter-spacing: 2px;">${trackingCode}</h2>
                        <p style="color: #166534; font-weight: 600; margin-top: 15px;">👉 Utilisez ce code dans la page de suivi pour localiser votre colis.</p>
                    </div>
                    <div style="display: flex; gap: 10px; justify-content: center;">
                        <a href="tracking.html?id=${trackingCode}" class="checkout-btn" style="text-decoration: none; padding: 12px 25px; background: #166534;">Suivre maintenant</a>
                        <a href="shop.html" class="checkout-btn" style="text-decoration: none; padding: 12px 25px; background: #666;">Retour Boutique</a>
                    </div>
                `;
            }
        }
        
        closeTrackingModal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.processFinalOrder = function() {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const name = document.getElementById('orderFullname').value;
        const phone = document.getElementById('orderPhone').value;
        const address = document.getElementById('orderAddress').value;
        const wilaya = document.getElementById('orderWilaya').value;
        
        // Simple internal ID for orders without tracking
        const simpleId = 'ORD-' + Math.floor(Math.random() * 100000);
        
        // Save order to history
        const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const productsPrice = parseInt(document.getElementById('summarySubtotalHT').textContent.replace(/\D/g,'')) || 0;
        const shippingPrice = parseInt(document.getElementById('summaryShipping').textContent.replace(/\D/g,'')) || 0;
        const finalTotal = productsPrice + shippingPrice;

        const newOrder = {
            orderId: simpleId,
            userId: user ? (user.email || user.username) : 'Guest',
            userName: name,
            phone: phone,
            address: address + ', ' + wilaya,
            items: cart.filter((item, idx) => document.querySelectorAll('.item-checkbox input')[idx].checked),
            total: finalTotal,
            shippingPrice: shippingPrice,
            status: 'pending',
            date: new Date().toISOString()
        };
        
        currentOrderForTracking = newOrder; // Store for potential tracking upgrade
        
        userOrders.push(newOrder);
        localStorage.setItem('userOrders', JSON.stringify(userOrders));

        localStorage.removeItem('cart');
        if (window.updateCartCount) window.updateCartCount();

        // Close modal
        closeConfirmModal();

        // Show success
        const checkoutSection = document.getElementById('checkoutSection');
        checkoutSection.innerHTML = `
            <div class="order-success-premium" style="text-align: center; padding: 40px 20px;">
                <div style="width: 80px; height: 80px; background: #f9fbf2; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; border: 2px solid #526315;">
                    <i class="fa-solid fa-check" style="color: #526315; font-size: 2rem;"></i>
                </div>
                <h3 style="font-size: 1.8rem; margin-bottom: 20px;">${lang === 'ar' ? 'تم تأكيد طلبك!' : 'Commande Confirmée !'}</h3>
                
                <p style="color: #666; line-height: 1.6; margin-bottom: 30px; max-width: 500px; margin-left: auto; margin-right: auto;">
                    ${lang === 'ar' ? 'شكرا لثقتكم. سنتصل بكم قريبا لتأكيد تفاصيل التوصيل.' : 'Merci de votre confiance. Votre commande simple a été enregistrée avec succès. Notre équipe vous contactera bientôt.'}
                </p>

                <div style="background: #f8fafc; padding: 30px; border-radius: 15px; border: 1px dashed #cbd5e1; margin-bottom: 30px;">
                    <h4 style="margin-bottom: 15px; color: var(--dark);">Voulez-vous suivre votre livraison ?</h4>
                    <p style="font-size: 0.9rem; color: #64748b; margin-bottom: 20px;">Activez le suivi en temps réel pour seulement 200 DZD supplémentaires.</p>
                    <button class="checkout-btn" onclick="openTrackingService()" style="background: var(--primary); padding: 12px 30px;">
                        <i class="fa-solid fa-map-location-dot"></i> Suivre Livraison (Optionnel)
                    </button>
                </div>

                <a href="shop.html" style="text-decoration: none; color: #64748b; font-weight: 600;">Retour à la boutique</a>
            </div>
        `;
        document.getElementById('cartContent').style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // --- Init ---
    renderCart();

    // i18n support
    const currentLang = localStorage.getItem('preferred-lang') || 'fr';
    const translations = {
        fr: { "summary-subtotal-ht": "Sous-total (HT)", "summary-tva": "TVA (19%)", "summary-total": "Total (TTC)", "btn-confirm-order": "Confirmer ma commande" },
        ar: { "summary-subtotal-ht": "المجموع (بدون ضريبة)", "summary-tva": "الضريبة (19%)", "summary-total": "الإجمالي (شامل الضريبة)", "btn-confirm-order": "تأكيد طلبي" }
    };

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) el.textContent = translations[currentLang][key];
    });

});
