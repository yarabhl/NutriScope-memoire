/**
 * NutriScope — Logistics Manager Dashboard (v5)
 * Connected to live Django REST + PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    if (!user || user.type !== 'logistics' || !token) {
        window.location.href = 'account.html';
        return;
    }

    // State
    let cachedOrders = [];
    let cachedDrivers = [];
    let selectedIssueOrderId = null;
    let selectedIssueType = null;

    // Translation Helper
    function t(key) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        return (translations[lang] && translations[lang][key]) ? translations[lang][key] : key;
    }

    // Name Badge
    const logiNameEl = document.getElementById('logiNameBadge');
    if (logiNameEl && user.name) {
        logiNameEl.textContent = user.name.split(' ')[0] + ' — Logistique';
    }

    /* ════════════════════════════════════════════════════════
       1. DATA FETCHING
     ════════════════════════════════════════════════════════ */
    async function fetchData() {
        try {
            // Fetch Drivers
            const driversRes = await fetch('http://127.0.0.1:8080/api/auth/drivers/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (driversRes.ok) cachedDrivers = await driversRes.json();

            // Fetch Orders
            const ordersRes = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (ordersRes.ok) cachedOrders = await ordersRes.json();

            renderKanban();
            renderStats();
            renderDashboard();
            renderMapView();
        } catch (err) {
            console.error(err);
        }
    }

    function getActiveCount(email, orders) {
        return orders.filter(o =>
            o.delivery_assignment?.driver_details?.email === email &&
            ['logistics', 'delivery'].includes(o.status)
        ).length;
    }

    function timeAgo(isoStr) {
        if (!isoStr) return '—';
        const mins = Math.floor((Date.now() - new Date(isoStr)) / 60000);
        if (mins < 1)   return 'à l\'instant';
        if (mins < 60)  return `il y a ${mins} min`;
        const hrs = Math.floor(mins / 60);
        if (hrs < 24)   return `il y a ${hrs}h`;
        return `il y a ${Math.floor(hrs/24)}j`;
    }

    function escHtml(s) {
        if (!s) return '';
        return String(s)
            .replace(/&/g,'&amp;').replace(/</g,'&lt;')
            .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    }

    /* ════════════════════════════════════════════════════════
       2. KPI CARDS
     ════════════════════════════════════════════════════════ */
    function updateKPIs(orders) {
        const pending   = orders.filter(o => ['pending', 'paid'].includes(o.status)).length;
        const active    = orders.filter(o => ['warehouse', 'logistics', 'delivery'].includes(o.status)).length;
        const delivered = orders.filter(o => o.status === 'delivered').length;

        animateCounter('kpiTotal',     orders.length);
        animateCounter('kpiPending',   pending);
        animateCounter('kpiActive',    active);
        animateCounter('kpiDelivered', delivered);
    }

    function animateCounter(id, target) {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = target;
    }

    /* ════════════════════════════════════════════════════════
       3. KANBAN BOARD
     ════════════════════════════════════════════════════════ */
    function buildDriverOptions(orders, selectedEmail) {
        let html = `<option value="">— Choisir un livreur —</option>`;
        cachedDrivers.forEach(d => {
            const busy = getActiveCount(d.email, orders);
            const sel  = d.email === selectedEmail ? 'selected' : '';
            html += `<option value="${escHtml(d.email)}" ${sel}>🏍 ${escHtml(d.name || d.email)} (${busy} actif${busy > 1 ? 's' : ''})</option>`;
        });
        return html;
    }

    function renderColumn(colId, countId, orders, delay = 0) {
        const col   = document.getElementById(colId);
        const cntEl = document.getElementById(countId);
        if (!col || !cntEl) return;

        cntEl.textContent = orders.length;

        if (orders.length === 0) {
            col.innerHTML = `<div class="kanban-empty">
                <i class="fa-solid fa-inbox"></i><p>Aucune commande</p>
            </div>`;
            return;
        }

        col.innerHTML = orders.map((o, i) => {
            const clientName = o.client_details?.name || o.client_details?.email || 'Client';
            const initial  = clientName.charAt(0).toUpperCase();
            const pillClass  = `pill-${o.status}`;
            const pillLabel  = o.status === 'pending'    ? 'Attente Paiement' :
                               o.status === 'paid'       ? 'Payée (Entrepôt)' :
                               o.status === 'warehouse'  ? 'Magasin Prêt' :
                               o.status === 'logistics'  ? 'Transit Hub' :
                               o.status === 'delivery'   ? 'En Livraison' :
                               o.status === 'delivered'  ? 'Livrée' :
                               o.status === 'cancelled'  ? 'Annulée' : o.status;

            const itemsHtml = (o.items || []).map(it =>
                `<div class="ok-prod-row"><i class="fa-solid fa-circle-dot"></i> ${escHtml(it.product_details?.name_fr || 'Produit')} ×${it.quantity}</div>`
            ).join('');

            let assignSection = '';
            
            if (o.status === 'pending' || o.status === 'paid') {
                assignSection = `
                    <div class="ok-assign">
                        <span style="font-size:0.8rem; color:#64748b; font-style:italic;">En attente de préparation entrepôt</span>
                    </div>`;
            } else if (o.status === 'warehouse') {
                assignSection = `
                    <div class="ok-assign">
                        <select class="driver-select" id="sel-${o.id}">
                            ${buildDriverOptions(cachedOrders, '')}
                        </select>
                        <button class="btn-assign" onclick="assignDriver(${o.id})">
                            <i class="fa-solid fa-paper-plane"></i> Assigner Livreur
                        </button>
                    </div>`;
            } else if (o.status === 'logistics' || o.status === 'delivery') {
                const driverName = o.delivery_assignment?.driver_details?.name || o.delivery_assignment?.driver_details?.email || 'Livreur';
                assignSection = `
                    <div class="ok-assign">
                        <div class="assigned-driver-tag">
                            <i class="fa-solid fa-truck-fast"></i>
                            ${escHtml(driverName)}
                        </div>
                    </div>`;
            } else if (o.status === 'delivered') {
                const driverName = o.delivery_assignment?.driver_details?.name || o.delivery_assignment?.driver_details?.email || 'Livreur';
                assignSection = `
                    <div class="ok-assign">
                        <div class="assigned-driver-tag">
                            <i class="fa-solid fa-circle-check"></i>
                            Livré par ${escHtml(driverName)}
                        </div>
                    </div>`;
            }

            return `
            <div class="order-kanban-card" style="animation-delay:${(i * 60 + delay)}ms">
                <div class="ok-card-top">
                    <div class="ok-client">
                        <div class="ok-avatar">${initial}</div>
                        <div>
                            <div class="ok-client-name">${escHtml(clientName)}</div>
                            <div class="ok-order-ref">#${o.id} · ${timeAgo(o.created_at)}</div>
                        </div>
                    </div>
                    <span class="status-pill ${pillClass}">${pillLabel}</span>
                </div>
                <div class="ok-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${escHtml(o.delivery_address || 'Annaba')}</span>
                </div>
                <div class="ok-products">${itemsHtml}</div>
                ${assignSection}
            </div>`;
        }).join('');
    }

    function renderKanban() {
        updateKPIs(cachedOrders);

        const pending    = cachedOrders.filter(o => ['pending', 'paid'].includes(o.status));
        const preparing  = cachedOrders.filter(o => o.status === 'warehouse');
        const inDelivery = cachedOrders.filter(o => ['logistics', 'delivery'].includes(o.status));
        const delivered  = cachedOrders.filter(o => ['delivered', 'cancelled'].includes(o.status));

        renderColumn('colPending',    'colCountPending',    pending,    0);
        renderColumn('colPreparing',  'colCountPreparing',  preparing,  50);
        renderColumn('colActive',     'colCountActive',     inDelivery, 100);
        renderColumn('colDelivered',  'colCountDelivered',  delivered,  150);
    }

    /* ════════════════════════════════════════════════════════
       4. ASSIGN DRIVER
     ════════════════════════════════════════════════════════ */
    window.assignDriver = async function(orderId) {
        const sel = document.getElementById('sel-' + orderId);
        if (!sel || !sel.value) {
            notify('Veuillez sélectionner un livreur.', 'error');
            return;
        }
        const email = sel.value;

        try {
            const res = await fetch(`http://127.0.0.1:8080/api/orders/${orderId}/status/`, {
                method: 'PATCH',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status: 'logistics',
                    driver_email: email
                })
            });

            if (res.ok) {
                notify('✅ Livreur assigné et commande expédiée au transit hub !', 'success');
                fetchData();
            } else {
                const data = await res.json();
                notify(data.error || 'Erreur lors de l\'assignation', 'error');
            }
        } catch (err) {
            console.error(err);
        }
    };

    /* ════════════════════════════════════════════════════════
       5. MAP VIEW
     ════════════════════════════════════════════════════════ */
    function renderMapView() {
        const active  = cachedOrders.filter(o => ['logistics', 'delivery'].includes(o.status));
        const listEl  = document.getElementById('mapDeliveriesList');
        const countEl = document.getElementById('mapActiveCount');

        if (countEl) countEl.textContent = `${active.length} livraison${active.length !== 1 ? 's' : ''} active${active.length !== 1 ? 's' : ''}`;

        if (!listEl) return;
        if (!active.length) {
            listEl.innerHTML = `<div style="text-align:center;padding:30px;color:#aaa;font-size:.85rem;">
                <i class="fa-solid fa-truck fa-2x" style="opacity:.2;display:block;margin-bottom:10px;"></i>
                Aucune livraison active
            </div>`;
            return;
        }

        listEl.innerHTML = active.map(o => {
            const driverName = o.delivery_assignment?.driver_details?.name || o.delivery_assignment?.driver_details?.email || 'Livreur';
            const clientName = o.client_details?.name || o.client_details?.email || 'Client';

            return `
            <div class="map-delivery-item">
                <div class="map-di-top">
                    <span class="map-di-ref">#${o.id}</span>
                    <span class="status-pill pill-${o.status}" style="font-size:.68rem;padding:3px 9px;">
                        ${o.status === 'logistics' ? 'Transit Hub' : 'En route'}
                    </span>
                </div>
                <div class="map-di-client">${escHtml(clientName)}</div>
                <div class="map-di-loc">
                    <i class="fa-solid fa-location-dot"></i>
                    ${escHtml(o.delivery_address || 'Annaba')}
                </div>
                <div class="map-di-driver">
                    <i class="fa-solid fa-truck-fast"></i> ${escHtml(driverName)}
                </div>
            </div>`;
        }).join('');
    }

    /* ════════════════════════════════════════════════════════
       6. STATISTICS
     ════════════════════════════════════════════════════════ */
    function renderStats() {
        const pending   = cachedOrders.filter(o => ['pending', 'paid'].includes(o.status)).length;
        const active    = cachedOrders.filter(o => ['warehouse', 'logistics', 'delivery'].includes(o.status)).length;
        const delivered = cachedOrders.filter(o => o.status === 'delivered').length;
        const total     = cachedOrders.length;

        // Donut
        const rate = total > 0 ? Math.round((delivered / total) * 100) : 0;
        const circumference = 2 * Math.PI * 40; // r=40
        const offset = circumference - (rate / 100) * circumference;
        const donutCircle = document.getElementById('donutCircle');
        const donutText   = document.getElementById('donutText');
        if (donutCircle) donutCircle.style.strokeDashoffset = offset;
        if (donutText)   donutText.textContent = rate + '%';

        setT('lgDelivered', delivered);
        setT('lgActive',    active);
        setT('lgPending',   pending);
        setT('lgIssues',    0);

        // Bar chart: orders by status
        const counts = { pending: 0, paid: 0, warehouse: 0, logistics: 0, delivery: 0, delivered: 0, cancelled: 0 };
        cachedOrders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1; });
        
        const barChart = document.getElementById('wilayaBarChart');
        if (barChart) {
            barChart.innerHTML = Object.entries(counts).map(([status, count]) => `
                <div class="bar-row">
                    <span class="bar-label">${escHtml(status)}</span>
                    <div class="bar-track">
                        <div class="bar-fill" style="width:${Math.min(100, count * 10)}%"></div>
                    </div>
                    <span class="bar-value">${count}</span>
                </div>`).join('');
        }
    }

    function setT(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function notify(msg, type = 'success') {
        if (window.showNotification) window.showNotification(msg, type);
    }

    /* ════════════════════════════════════════════════════════
       7. DASHBOARD RENDERING
     ════════════════════════════════════════════════════════ */
    function renderDashboard() {
        const recentTable = document.getElementById('recentOrdersTable');
        if (recentTable) {
            const recent = cachedOrders.slice(-6).reverse(); // Last 6 orders
            if (recent.length === 0) {
                recentTable.innerHTML = `<p style="text-align:center;padding:20px;color:#aaa;">Aucune commande récente.</p>`;
            } else {
                recentTable.innerHTML = `
                <table class="data-table" style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <thead>
                        <tr style="text-align:left; border-bottom:2px solid #eee; font-size:0.85rem; color:#666;">
                            <th style="padding:12px;">ID</th>
                            <th style="padding:12px;">Client</th>
                            <th style="padding:12px;">Statut</th>
                            <th style="padding:12px;">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${recent.map(o => {
                            const clientName = o.client_details?.name || o.client_details?.email || 'Client';
                            return `
                            <tr style="border-bottom:1px solid #f5f5f5; font-size:0.9rem;">
                                <td style="padding:12px; font-weight:700;">#${o.id}</td>
                                <td style="padding:12px;">${escHtml(clientName)}</td>
                                <td style="padding:12px;"><span class="status-pill pill-${o.status}">${o.status}</span></td>
                                <td style="padding:12px;">${timeAgo(o.created_at)}</td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>`;
            }
        }
    }

    // Initial Load
    fetchData();

    // Auto-refresh every 10s
    setInterval(fetchData, 10000);
});
