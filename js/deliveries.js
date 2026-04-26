/**
 * NutriScope – Delivery Driver Dashboard
 * Handles: available orders, active deliveries, accept/refuse,
 *          mark-as-delivered confirmation, map modal, real-time polling
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ══════════════════════════════════════════════════════════
       0. AUTH GUARD
    ══════════════════════════════════════════════════════════ */
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'delivery') {
        window.location.href = 'account.html';
        return;
    }

    const driverEmail = user.email;
    const driverName  = user.name || 'Livreur';
    const lang        = localStorage.getItem('preferred-lang') || 'fr';

    /* ══════════════════════════════════════════════════════════
       1. DOM REFS
    ══════════════════════════════════════════════════════════ */
    const availableList  = document.getElementById('availableList');
    const activeList     = document.getElementById('activeList');
    const badgeAvailable = document.getElementById('badgeAvailable');
    const badgeActive    = document.getElementById('badgeActive');
    const statAvailable  = document.getElementById('statAvailable');
    const statActive     = document.getElementById('statActive');
    const statDelivered  = document.getElementById('statDelivered');
    const driverBadge    = document.getElementById('driverNameBadge');
    const tabBtns        = document.querySelectorAll('.del-tab-btn');
    const panels         = document.querySelectorAll('.del-panel');

    // Notification popup
    const notifPopup  = document.getElementById('newOrderPopup');
    const notifClose  = document.getElementById('closePopup');
    const popupBar    = document.getElementById('popupBar');

    // Map modal
    const mapOverlay       = document.getElementById('mapOverlay');
    const mapCloseBtn      = document.getElementById('mapCloseBtn');
    const mapCloseBtnFoot  = document.getElementById('mapCloseBtnFooter');
    const mapAddressText   = document.getElementById('mapAddressText');
    const mapPinLabel      = document.getElementById('mapPinLabel');
    const openGMapsLink    = document.getElementById('openGoogleMaps');

    // Confirm delivered modal
    const confirmOverlay = document.getElementById('confirmOverlay');
    const confirmYes     = document.getElementById('confirmYes');
    const confirmNo      = document.getElementById('confirmNo');

    /* ══════════════════════════════════════════════════════════
       2. DRIVER BADGE
    ══════════════════════════════════════════════════════════ */
    if (driverBadge) {
        const firstName = driverName.split(' ')[0];
        driverBadge.textContent = firstName + ' · En ligne';
    }

    /* ══════════════════════════════════════════════════════════
       3. TRANSLATIONS
    ══════════════════════════════════════════════════════════ */
    const T = {
        fr: {
            accept:        'Accepter',
            refuse:        'Refuser',
            map:           'Voir sur map',
            delivered:     'Marquer livré',
            pending:       'En attente',
            processing:    'Pris en charge',
            shipped:       'En route',
            delivered_lbl: 'Livré',
            cancelled:     'Annulé',
            noAvailable:   'Aucune livraison disponible pour le moment.',
            noActive:      'Pas de livraisons en cours. Acceptez une commande d\'abord.',
            accepted:      'Commande prise en charge !',
            refused:       'Commande refusée.',
            confirmedDel:  '🎉 Livraison confirmée !',
            total:         'Total à encaisser',
            fullAddress:   'Adresse complète',
            clientPhone:   'Téléphone client',
            products:      'Produits commandés',
            orderRef:      'Réf. commande',
        },
        en: {
            accept:        'Accept',
            refuse:        'Refuse',
            map:           'View on map',
            delivered:     'Mark as Delivered',
            pending:       'Pending',
            processing:    'In Progress',
            shipped:       'On the Way',
            delivered_lbl: 'Delivered',
            cancelled:     'Cancelled',
            noAvailable:   'No deliveries available at the moment.',
            noActive:      'No active deliveries. Accept an order first.',
            accepted:      'Order accepted!',
            refused:       'Order refused.',
            confirmedDel:  '🎉 Delivered successfully!',
            total:         'Collection Total',
            fullAddress:   'Full Address',
            clientPhone:   'Client Phone',
            products:      'Ordered Products',
            orderRef:      'Order Ref.',
        },
        ar: {
            accept:        'قبول',
            refuse:        'رفض',
            map:           'عرض على الخريطة',
            delivered:     'تم التسليم',
            pending:       'قيد الانتظار',
            processing:    'مقبول',
            shipped:       'في الطريق',
            delivered_lbl: 'تم التسليم',
            cancelled:     'ملغى',
            noAvailable:   'لا توجد توصيلات متاحة حالياً.',
            noActive:      'لا توجد توصيلات نشطة. اقبل طلباً أولاً.',
            accepted:      'تم قبول الطلب!',
            refused:       'تم رفض الطلب.',
            confirmedDel:  '🎉 تم التسليم بنجاح!',
            total:         'الإجمالي للتحصيل',
            fullAddress:   'العنوان الكامل',
            clientPhone:   'هاتف العميل',
            products:      'المنتجات المطلوبة',
            orderRef:      'رقم الطلب',
        }
    };
    const t = T[lang] || T.fr;

    function statusLabel(status) {
        const map = {
            pending:    t.pending,
            processing: t.processing,
            shipped:    t.shipped,
            delivered:  t.delivered_lbl,
            cancelled:  t.cancelled,
        };
        return map[status] || status;
    }

    /* ══════════════════════════════════════════════════════════
       4. DATA HELPERS
    ══════════════════════════════════════════════════════════ */
    function getOrders()       { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    function saveOrders(arr)   { localStorage.setItem('userOrders', JSON.stringify(arr)); }
    function getRefused()      { return JSON.parse(sessionStorage.getItem('refusedOrders') || '[]'); }
    function addRefused(id)    {
        const r = getRefused();
        if (!r.includes(id)) { r.push(id); sessionStorage.setItem('refusedOrders', JSON.stringify(r)); }
    }

    function getAvailableOrders(orders) {
        const refused = getRefused();
        return orders.filter(o =>
            o.status === 'pending' &&
            !o.assignedTo &&
            !refused.includes(o.orderId)
        );
    }

    function getMyActiveOrders(orders) {
        return orders.filter(o =>
            o.assignedTo === driverEmail &&
            o.status !== 'delivered' &&
            o.status !== 'cancelled'
        );
    }

    function countMyDeliveredToday(orders) {
        const today = new Date().toDateString();
        return orders.filter(o =>
            o.assignedTo === driverEmail &&
            o.status === 'delivered' &&
            o.deliveredAt &&
            new Date(o.deliveredAt).toDateString() === today
        ).length;
    }

    /* ══════════════════════════════════════════════════════════
       5. RENDER: AVAILABLE ORDERS
    ══════════════════════════════════════════════════════════ */
    function renderAvailable() {
        const orders    = getOrders();
        const available = getAvailableOrders(orders);

        const count = available.length;
        badgeAvailable.textContent = count;
        statAvailable.textContent  = count;

        if (count === 0) {
            availableList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-truck-fast"></i></div>
                    <p>${t.noAvailable}</p>
                </div>`;
            return;
        }

        availableList.innerHTML = available.map((order, idx) => {
            const initial  = (order.userName || 'C').charAt(0).toUpperCase();
            const wilaya   = order.wilaya || 'Alger';
            const address  = order.address || 'Adresse non précisée';
            const delay    = (idx * 80) + 'ms';

            const itemsHTML = (order.items || []).map(item => `
                <div class="prod-row">
                    <span class="prod-name">${escHtml(item.name)}</span>
                    <span class="prod-qty">×${item.quantity}</span>
                    <span class="prod-price">${(item.price * item.quantity).toLocaleString()} DZD</span>
                </div>`).join('');

            return `
            <div class="delivery-card available-card" id="card-${order.orderId}" style="animation-delay:${delay}">
                <div class="card-top">
                    <div class="client-info">
                        <div class="client-avatar">${initial}</div>
                        <div>
                            <span class="client-name"><i class="fa-solid fa-user" style="font-size:.8rem;opacity:.6;"></i> ${escHtml(order.userName || 'Client Anonyme')}</span>
                            <span class="order-ref">#${order.orderId}</span>
                        </div>
                    </div>
                    <span class="status-pill pill-pending">${t.pending}</span>
                </div>

                <div class="card-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span class="loc-text">${escHtml(wilaya)} — ${escHtml(address)}</span>
                </div>

                <div class="card-products">
                    <div class="card-products-title"><i class="fa-solid fa-box-open" style="margin-right:5px;"></i>${t.products}</div>
                    ${itemsHTML}
                </div>

                <div class="card-footer">
                    <div class="total-block">
                        <span class="total-lbl">${t.total}</span>
                        <span class="total-val">${order.total.toLocaleString()} <em>DZD</em></span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-refuse" onclick="refuseOrder('${order.orderId}')">
                            <i class="fa-solid fa-xmark"></i> ${t.refuse}
                        </button>
                        <button class="btn-accept" onclick="acceptOrder('${order.orderId}')">
                            <i class="fa-solid fa-check"></i> ${t.accept}
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    /* ══════════════════════════════════════════════════════════
       6. RENDER: ACTIVE DELIVERIES
    ══════════════════════════════════════════════════════════ */
    function renderActive() {
        const orders = getOrders();
        const active = getMyActiveOrders(orders);

        const count = active.length;
        badgeActive.textContent = count;
        statActive.textContent  = count;
        statDelivered.textContent = countMyDeliveredToday(orders);

        if (count === 0) {
            activeList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-box-open"></i></div>
                    <p>${t.noActive}</p>
                </div>`;
            return;
        }

        activeList.innerHTML = active.map((order, idx) => {
            const initial = (order.userName || 'C').charAt(0).toUpperCase();
            const wilaya  = order.wilaya  || 'Alger';
            const address = order.address || 'Adresse non précisée';
            const phone   = order.userPhone || '—';
            const delay   = (idx * 80) + 'ms';

            const statusKey = order.status === 'processing' ? 'processing'
                            : order.status === 'shipped'    ? 'shipped'
                            : 'processing';
            const pillClass = `pill-${statusKey}`;

            const itemsHTML = (order.items || []).map(item => `
                <div class="prod-row">
                    <span class="prod-name">${escHtml(item.name)}</span>
                    <span class="prod-qty">×${item.quantity}</span>
                </div>`).join('');

            // Encode for data attributes
            const safeWilaya  = encodeAttr(wilaya);
            const safeAddress = encodeAttr(address);

            return `
            <div class="delivery-card active-card" id="active-${order.orderId}" style="animation-delay:${delay}">
                <div class="card-top">
                    <div class="client-info">
                        <div class="client-avatar active-av">${initial}</div>
                        <div>
                            <span class="client-name"><i class="fa-solid fa-user" style="font-size:.8rem;opacity:.6;"></i> ${escHtml(order.userName || 'Client Anonyme')}</span>
                            <span class="order-ref">#${order.orderId}</span>
                        </div>
                    </div>
                    <span class="status-pill ${pillClass}">${statusLabel(order.status)}</span>
                </div>

                <div class="active-details">
                    <div class="detail-cell">
                        <i class="fa-solid fa-location-dot"></i>
                        <div>
                            <label>${t.fullAddress}</label>
                            <span>${escHtml(wilaya)}, ${escHtml(address)}</span>
                        </div>
                    </div>
                    <div class="detail-cell">
                        <i class="fa-solid fa-phone"></i>
                        <div>
                            <label>${t.clientPhone}</label>
                            <span>${escHtml(phone)}</span>
                        </div>
                    </div>
                </div>

                <div class="card-products">
                    <div class="card-products-title"><i class="fa-solid fa-box-open" style="margin-right:5px;"></i>${t.products}</div>
                    ${itemsHTML}
                </div>

                <div class="card-footer">
                    <div class="total-block">
                        <span class="total-lbl">${t.total}</span>
                        <span class="total-val">${order.total.toLocaleString()} <em>DZD</em></span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-map"
                            onclick="openMapModal('${order.orderId}', '${safeWilaya}', '${safeAddress}')">
                            <i class="fa-solid fa-map-location-dot"></i> ${t.map}
                        </button>
                        <button class="btn-delivered"
                            onclick="askConfirmDelivered('${order.orderId}')">
                            <i class="fa-solid fa-box-check"></i> ${t.delivered}
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    /* ══════════════════════════════════════════════════════════
       7. ACTIONS
    ══════════════════════════════════════════════════════════ */

    /** Accept order → set assignedTo, status = processing, switch tab */
    window.acceptOrder = function(orderId) {
        const orders = getOrders();
        const idx    = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].assignedTo  = driverEmail;
        orders[idx].status      = 'processing';
        orders[idx].acceptedAt  = new Date().toISOString();
        saveOrders(orders);

        // Animate card out
        const card = document.getElementById('card-' + orderId);
        if (card) animateOut(card, () => {
            renderAvailable();
            renderActive();
            switchTab('panel-active');
        });

        notify(t.accepted, 'success');
    };

    /** Refuse order → hide for this session only */
    window.refuseOrder = function(orderId) {
        const card = document.getElementById('card-' + orderId);
        if (card) {
            animateOut(card, () => {
                addRefused(orderId);
                renderAvailable();
            });
        } else {
            addRefused(orderId);
            renderAvailable();
        }
        notify(t.refused, 'error');
    };

    /** Open confirmation modal before marking as delivered */
    let pendingDeliveredId = null;
    window.askConfirmDelivered = function(orderId) {
        pendingDeliveredId = orderId;
        confirmOverlay.classList.add('open');
    };

    confirmYes?.addEventListener('click', () => {
        confirmOverlay.classList.remove('open');
        if (pendingDeliveredId) {
            markDelivered(pendingDeliveredId);
            pendingDeliveredId = null;
        }
    });
    confirmNo?.addEventListener('click', () => {
        confirmOverlay.classList.remove('open');
        pendingDeliveredId = null;
    });
    confirmOverlay?.addEventListener('click', e => {
        if (e.target === confirmOverlay) {
            confirmOverlay.classList.remove('open');
            pendingDeliveredId = null;
        }
    });

    /** Mark order as delivered */
    function markDelivered(orderId) {
        const orders = getOrders();
        const idx    = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].status      = 'delivered';
        orders[idx].deliveredAt = new Date().toISOString();
        saveOrders(orders);

        // Animate card out with success flash
        const card = document.getElementById('active-' + orderId);
        if (card) {
            card.style.transition  = 'all .4s ease';
            card.style.background  = '#f0fdf4';
            card.style.borderColor = '#86efac';
            setTimeout(() => animateOut(card, () => {
                renderActive();
                renderAvailable();
            }), 400);
        } else {
            renderActive();
            renderAvailable();
        }

        notify(t.confirmedDel, 'success');
    }

    /* ══════════════════════════════════════════════════════════
       8. MAP MODAL
    ══════════════════════════════════════════════════════════ */
    window.openMapModal = function(orderId, wilayaEncoded, addressEncoded) {
        const wilaya  = decodeAttr(wilayaEncoded);
        const address = decodeAttr(addressEncoded);
        const full    = `${address}, ${wilaya}, Algérie`;
        const query   = encodeURIComponent(full);

        mapAddressText.textContent  = full;
        mapPinLabel.textContent     = `${wilaya}`;
        openGMapsLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;

        mapOverlay.classList.add('open');
    };

    function closeMapModal() { mapOverlay.classList.remove('open'); }
    mapCloseBtn?.addEventListener('click',     closeMapModal);
    mapCloseBtnFoot?.addEventListener('click', closeMapModal);
    mapOverlay?.addEventListener('click', e => { if (e.target === mapOverlay) closeMapModal(); });

    /* ══════════════════════════════════════════════════════════
       9. TAB SWITCHING
    ══════════════════════════════════════════════════════════ */
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.panel));
    });

    function switchTab(panelId) {
        tabBtns.forEach(b => b.classList.remove('active'));
        panels.forEach(p  => p.classList.remove('active'));
        const targetBtn = document.querySelector(`[data-panel="${panelId}"]`);
        const targetPan = document.getElementById(panelId);
        if (targetBtn) targetBtn.classList.add('active');
        if (targetPan) targetPan.classList.add('active');
    }

    /* ══════════════════════════════════════════════════════════
       10. REAL-TIME NOTIFICATION (POLLING)
    ══════════════════════════════════════════════════════════ */
    let lastAvailableCount = getAvailableOrders(getOrders()).length;
    let popupTimer         = null;

    function showNewOrderPopup() {
        if (notifPopup.classList.contains('show')) return; // already visible

        // Reset animation bar
        if (popupBar) {
            popupBar.style.animation = 'none';
            // force reflow
            void popupBar.offsetWidth;
            popupBar.style.animation = 'progressBar 6s linear forwards';
        }

        notifPopup.classList.add('show');
        clearTimeout(popupTimer);
        popupTimer = setTimeout(() => notifPopup.classList.remove('show'), 6200);
    }

    notifClose?.addEventListener('click', () => {
        clearTimeout(popupTimer);
        notifPopup.classList.remove('show');
    });

    function poll() {
        const orders   = getOrders();
        const current  = getAvailableOrders(orders).length;

        if (current > lastAvailableCount) {
            showNewOrderPopup();
        }
        lastAvailableCount = current;

        renderAvailable();
        renderActive();
    }

    // Poll every 8 seconds
    setInterval(poll, 8000);

    // Also listen to storage events (cross-tab changes)
    window.addEventListener('storage', e => {
        if (e.key === 'userOrders') poll();
    });

    /* ══════════════════════════════════════════════════════════
       11. HELPERS
    ══════════════════════════════════════════════════════════ */
    function notify(msg, type = 'success') {
        if (window.showNotification) window.showNotification(msg, type);
    }

    function animateOut(el, callback) {
        el.style.transition = 'opacity .3s ease, transform .3s ease';
        el.style.opacity    = '0';
        el.style.transform  = 'scale(0.94)';
        setTimeout(() => { el.remove(); if (callback) callback(); }, 320);
    }

    function escHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Encode special chars for HTML attribute (single-quote safe)
    function encodeAttr(str) {
        return encodeURIComponent(str || '');
    }
    function decodeAttr(str) {
        try { return decodeURIComponent(str || ''); } catch { return str || ''; }
    }

    /* ══════════════════════════════════════════════════════════
       12. SEED DEMO DATA (only if no orders exist)
    ══════════════════════════════════════════════════════════ */
    function seedDemoOrders() {
        const existing = getOrders();
        if (existing.length > 0) return; // don't overwrite real data

        const demo = [
            {
                orderId:   'NS-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                userName:  'Amina Benali',
                userPhone: '0551 23 45 67',
                wilaya:    'Alger',
                address:   '12 Rue des Frères Bouadou, Birtouta',
                items: [
                    { name: 'Miel de Thym', quantity: 2, price: 1800 },
                    { name: 'Huile d\'Olive Kabylie', quantity: 1, price: 1400 }
                ],
                total: 5000,
                status: 'pending',
                createdAt: new Date().toISOString(),
                assignedTo: null
            },
            {
                orderId:   'NS-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                userName:  'Karim Meziane',
                userPhone: '0661 98 76 54',
                wilaya:    'Oran',
                address:   '5 Boulevard Millénium, Es Senia',
                items: [
                    { name: 'Dattes Deglet Nour', quantity: 3, price: 850 }
                ],
                total: 2550,
                status: 'pending',
                createdAt: new Date(Date.now() - 300000).toISOString(),
                assignedTo: null
            },
            {
                orderId:   'NS-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                userName:  'Fatima Zohra Hadj',
                userPhone: '0770 11 22 33',
                wilaya:    'Constantine',
                address:   '8 Cité Amri Bechir, El Khroub',
                items: [
                    { name: 'Miel de Harmel', quantity: 1, price: 1300 },
                    { name: 'Figue Sèche', quantity: 2, price: 600 }
                ],
                total: 2500,
                status: 'pending',
                createdAt: new Date(Date.now() - 600000).toISOString(),
                assignedTo: null
            }
        ];

        saveOrders(demo);
    }

    /* ══════════════════════════════════════════════════════════
       13. INIT
    ══════════════════════════════════════════════════════════ */
    seedDemoOrders();
    renderAvailable();
    renderActive();

    // Check URL parameters for initial tab
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    if (tabParam === 'available') {
        switchTab('panel-available');
    } else if (tabParam === 'active') {
        switchTab('panel-active');
    }

});
