/**
 * NutriScope – Delivery Driver Dashboard (v5)
 * Handles: available orders, active deliveries, accept/refuse,
 *          mark-as-delivered confirmation, map modal, real-time polling
 * Connected to live Django REST + PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    if (!user || user.type !== 'delivery' || !token) {
        window.location.href = 'account.html';
        return;
    }

    const driverEmail = user.email;
    const driverName  = user.name || 'Livreur';
    const lang        = localStorage.getItem('preferred-lang') || 'fr';

    // State
    let cachedOrders = [];

    // DOM REFS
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

    // Confirm delivered modal
    const confirmOverlay = document.getElementById('confirmOverlay');
    const confirmYes     = document.getElementById('confirmYes');
    const confirmNo      = document.getElementById('confirmNo');

    // Driver Badge Name
    if (driverBadge) {
        const firstName = driverName.split(' ')[0];
        driverBadge.textContent = firstName + ' · En ligne';
    }

    const T = {
        fr: {
            accept:        'Prendre en charge',
            map:           'Voir sur map',
            delivered:     'Marquer livré',
            pending:       'À charger',
            processing:    'En cours',
            shipped:       'Livré',
            noAvailable:   'Aucun colis en attente de prise en charge.',
            noActive:      'Pas de livraisons en cours.',
            confirmedDel:  '🎉 Livraison confirmée !',
            total:         'Total à encaisser',
            fullAddress:   'Adresse complète',
            clientPhone:   'Téléphone client',
            products:      'Produits',
        },
        en: {
            accept:        'Start Delivery',
            map:           'View on map',
            delivered:     'Mark as Delivered',
            pending:       'Pending Pickup',
            processing:    'In Transit',
            shipped:       'Delivered',
            noAvailable:   'No packages pending pickup.',
            noActive:      'No active deliveries.',
            confirmedDel:  '🎉 Delivered successfully!',
            total:         'Collection Total',
            fullAddress:   'Full Address',
            clientPhone:   'Client Phone',
            products:      'Products',
        }
    };
    const t = T[lang] || T.fr;

    /* ══════════════════════════════════════════════════════════
       1. DATA FETCHING
     ══════════════════════════════════════════════════════════ */
    async function fetchDeliveries() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (res.ok) {
                cachedOrders = await res.json();
                renderAvailable();
                renderActive();
            }
        } catch (err) {
            console.error(err);
        }
    }

    /* ══════════════════════════════════════════════════════════
       2. RENDER: AVAILABLE/ASSIGNED ORDERS
     ══════════════════════════════════════════════════════════ */
    function renderAvailable() {
        // Available for pickup are orders in 'logistics' status
        const available = cachedOrders.filter(o => o.status === 'logistics');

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
            const clientName = order.client_details?.name || order.client_details?.email || 'Client';
            const initial  = clientName.charAt(0).toUpperCase();
            const address  = order.delivery_address || 'Adresse non précisée';
            const delay    = (idx * 80) + 'ms';

            const itemsHTML = (order.items || []).map(item => `
                <div class="prod-row">
                    <span class="prod-name">${escHtml(item.product_details?.name_fr || 'Produit')}</span>
                    <span class="prod-qty">×${item.quantity}</span>
                    <span class="prod-price">${(parseFloat(item.price) * item.quantity).toLocaleString()} DZD</span>
                </div>`).join('');

            return `
            <div class="delivery-card available-card" id="card-${order.id}" style="animation-delay:${delay}">
                <div class="card-top">
                    <div class="client-info">
                        <div class="client-avatar">${initial}</div>
                        <div>
                            <span class="client-name"><i class="fa-solid fa-user" style="font-size:.8rem;opacity:.6;"></i> ${escHtml(clientName)}</span>
                            <span class="order-ref">#${order.id}</span>
                        </div>
                    </div>
                    <span class="status-pill pill-pending">${t.pending}</span>
                </div>

                <div class="card-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span class="loc-text">${escHtml(address)}</span>
                </div>

                <div class="card-products">
                    <div class="card-products-title"><i class="fa-solid fa-box-open" style="margin-right:5px;"></i>${t.products}</div>
                    ${itemsHTML}
                </div>

                <div class="card-footer">
                    <div class="total-block">
                        <span class="total-lbl">${t.total}</span>
                        <span class="total-val">${parseFloat(order.total_price).toLocaleString()} <em>DZD</em></span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-accept" style="width: 100%;" onclick="acceptOrder(${order.id})">
                            <i class="fa-solid fa-check"></i> ${t.accept}
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    /* ══════════════════════════════════════════════════════════
       3. RENDER: ACTIVE DELIVERIES
     ══════════════════════════════════════════════════════════ */
    function renderActive() {
        // Active in-transit orders are in 'delivery' status
        const active = cachedOrders.filter(o => o.status === 'delivery');
        const deliveredCount = cachedOrders.filter(o => o.status === 'delivered').length;

        const count = active.length;
        badgeActive.textContent = count;
        statActive.textContent  = count;
        statDelivered.textContent = deliveredCount;

        if (count === 0) {
            activeList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-box-open"></i></div>
                    <p>${t.noActive}</p>
                </div>`;
            return;
        }

        activeList.innerHTML = active.map((order, idx) => {
            const clientName = order.client_details?.name || order.client_details?.email || 'Client';
            const initial = clientName.charAt(0).toUpperCase();
            const address = order.delivery_address || 'Adresse non précisée';
            const phone   = order.delivery_phone || '—';
            const delay   = (idx * 80) + 'ms';

            const itemsHTML = (order.items || []).map(item => `
                <div class="prod-row">
                    <span class="prod-name">${escHtml(item.product_details?.name_fr || 'Produit')}</span>
                    <span class="prod-qty">×${item.quantity}</span>
                </div>`).join('');

            return `
            <div class="delivery-card active-card" id="active-${order.id}" style="animation-delay:${delay}">
                <div class="card-top">
                    <div class="client-info">
                        <div class="client-avatar active-av">${initial}</div>
                        <div>
                            <span class="client-name"><i class="fa-solid fa-user" style="font-size:.8rem;opacity:.6;"></i> ${escHtml(clientName)}</span>
                            <span class="order-ref">#${order.id}</span>
                        </div>
                    </div>
                    <span class="status-pill pill-processing">${t.processing}</span>
                </div>

                <div class="active-details">
                    <div class="detail-cell">
                        <i class="fa-solid fa-location-dot"></i>
                        <div>
                            <label>${t.fullAddress}</label>
                            <span>${escHtml(address)}</span>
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
                        <span class="total-val">${parseFloat(order.total_price).toLocaleString()} <em>DZD</em></span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-delivered" style="width: 100%;" onclick="askConfirmDelivered(${order.id})">
                            <i class="fa-solid fa-box-check"></i> ${t.delivered}
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    /* ══════════════════════════════════════════════════════════
       4. ACTIONS
     ══════════════════════════════════════════════════════════ */

    window.acceptOrder = async function(orderId) {
        try {
            const res = await fetch(`http://127.0.0.1:8080/api/orders/${orderId}/status/`, {
                method: 'PATCH',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: 'delivery' })
            });

            if (res.ok) {
                notify('🚚 Prise en charge validée. Colis en cours de livraison !', 'success');
                fetchDeliveries();
                switchTab('panel-active');
            }
        } catch (err) {
            console.error(err);
        }
    };

    let pendingDeliveredId = null;
    window.askConfirmDelivered = function(orderId) {
        pendingDeliveredId = orderId;
        confirmOverlay.classList.add('open');
    };

    confirmYes?.addEventListener('click', async () => {
        confirmOverlay.classList.remove('open');
        if (pendingDeliveredId) {
            try {
                const res = await fetch(`http://127.0.0.1:8080/api/orders/${pendingDeliveredId}/status/`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': 'Bearer ' + token,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ status: 'delivered' })
                });

                if (res.ok) {
                    notify(t.confirmedDel, 'success');
                    fetchDeliveries();
                }
            } catch (err) {
                console.error(err);
            }
            pendingDeliveredId = null;
        }
    });

    confirmNo?.addEventListener('click', () => {
        confirmOverlay.classList.remove('open');
        pendingDeliveredId = null;
    });

    /* ══════════════════════════════════════════════════════════
       5. TAB SWITCHING & POLLING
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

    function notify(msg, type = 'success') {
        if (window.showNotification) window.showNotification(msg, type);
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

    // Initial Load
    fetchDeliveries();

    // Poll every 8s
    setInterval(fetchDeliveries, 8000);
});
