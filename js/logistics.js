/**
 * NutriScope — Logistics Manager Dashboard
 * Kanban board, driver assignment (manual + auto), issue reporting,
 * map view, and real-time statistics.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ════════════════════════════════════════════════════════
       0. AUTH GUARD
    ════════════════════════════════════════════════════════ */
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'logistics') {
        window.location.href = 'account.html';
        return;
    }

    /* ════════════════════════════════════════════════════════
       1. SEED DEMO DATA (orders + drivers) if localStorage empty
    ════════════════════════════════════════════════════════ */
    function seedDemoData() {
        // ── Always seed drivers (independent of orders) ──
        if (!localStorage.getItem('deliveryDrivers')) {
            const drivers = [
                { email: 'yacine@delivery.com',  name: 'Yacine Meziani',   wilaya: 'Alger',       vehicle: 'moto'    },
                { email: 'karim@delivery.com',   name: 'Karim Boudjelida', wilaya: 'Oran',         vehicle: 'voiture' },
                { email: 'amira@delivery.com',   name: 'Amira Sahraoui',   wilaya: 'Constantine',  vehicle: 'voiture' },
                { email: 'bilal@delivery.com',   name: 'Bilal Hamroun',    wilaya: 'Alger',        vehicle: 'camion'  },
                { email: 'sara@delivery.com',    name: 'Sara Khelil',      wilaya: 'Sétif',        vehicle: 'moto'    },
            ];
            localStorage.setItem('deliveryDrivers', JSON.stringify(drivers));
        }

        // ── Force-seed rich logistics demo orders
        //    Uses a dedicated flag so we ALWAYS create orders with full fields
        //    (assignedTo, deliveredAt, issue...) even if the delivery page
        //    already wrote a simpler userOrders to localStorage.
        if (!localStorage.getItem('logiDemoSeeded')) {
            const makeId = () => 'NS-' + Math.random().toString(36).substr(2, 8).toUpperCase();
            const ts = (minsAgo) => new Date(Date.now() - minsAgo * 60000).toISOString();

            const orders = [
                {
                    orderId: makeId(), userName: 'Amina Benali', userPhone: '0551 23 45 67',
                    userId: 'amina@client.com',
                    wilaya: 'Alger', address: '12 Rue Frères Bouadou, Birtouta',
                    items: [{ name: 'Miel de Thym', quantity: 2, price: 1800 }, { name: 'Huile d\'Olive', quantity: 1, price: 1400 }],
                    total: 5000, status: 'pending', createdAt: ts(95), assignedTo: null
                },
                {
                    orderId: makeId(), userName: 'Karim Meziane', userPhone: '0661 98 76 54',
                    userId: 'karim@client.com',
                    wilaya: 'Oran', address: '5 Bd Millénium, Es Senia',
                    items: [{ name: 'Dattes Deglet Nour', quantity: 3, price: 850 }],
                    total: 2550, status: 'pending', createdAt: ts(60), assignedTo: null
                },
                {
                    orderId: makeId(), userName: 'Fatima Hadj', userPhone: '0770 11 22 33',
                    userId: 'fatima@client.com',
                    wilaya: 'Constantine', address: '8 Cité Amri Bechir, El Khroub',
                    items: [{ name: 'Miel de Harmel', quantity: 1, price: 1300 }, { name: 'Figues sèches', quantity: 2, price: 600 }],
                    total: 2500, status: 'processing', createdAt: ts(120),
                    assignedTo: 'yacine@delivery.com', acceptedAt: ts(80)
                },
                {
                    orderId: makeId(), userName: 'Mohamed Oualid', userPhone: '0556 44 55 66',
                    userId: 'oualid@client.com',
                    wilaya: 'Sétif', address: '22 Rue Pasteur, Sétif Centre',
                    items: [{ name: 'Eau de Rose', quantity: 4, price: 450 }],
                    total: 1800, status: 'shipped', createdAt: ts(180),
                    assignedTo: 'karim@delivery.com', acceptedAt: ts(140)
                },
                {
                    orderId: makeId(), userName: 'Yasmine Boukhedimi', userPhone: '0550 88 99 00',
                    userId: 'yasmine@client.com',
                    wilaya: 'Alger', address: '3 Allée des Jasmins, Hydra',
                    items: [{ name: 'Savon Beldi', quantity: 6, price: 300 }],
                    total: 1800, status: 'delivered', createdAt: ts(300),
                    assignedTo: 'bilal@delivery.com', deliveredAt: ts(40)
                },
                {
                    orderId: makeId(), userName: 'Hassan Krim', userPhone: '0665 33 22 11',
                    userId: 'hassan@client.com',
                    wilaya: 'Tizi Ouzou', address: '18 Village Aït Yahia',
                    items: [{ name: 'Huile d\'Argan', quantity: 2, price: 2200 }],
                    total: 4400, status: 'pending', createdAt: ts(30), assignedTo: null
                },
                {
                    orderId: makeId(), userName: 'Nadia Ferhat', userPhone: '0771 55 66 77',
                    userId: 'nadia@client.com',
                    wilaya: 'Béjaïa', address: '7 Rue de la Liberté, Béjaïa',
                    items: [{ name: 'Miel Sauvage', quantity: 1, price: 2500 }, { name: 'Thym séché', quantity: 3, price: 400 }],
                    total: 3700, status: 'processing', createdAt: ts(200),
                    assignedTo: 'amira@delivery.com', acceptedAt: ts(160),
                    issue: { type: 'retard', note: 'Route bloquée à Kherrata', reportedAt: ts(30) }
                },
                {
                    orderId: makeId(), userName: 'Riad Hamidi', userPhone: '0559 11 22 33',
                    userId: 'riad@client.com',
                    wilaya: 'Alger', address: '44 Cité des Orangers, Kouba',
                    items: [{ name: 'Couscous Artisanal', quantity: 5, price: 600 }],
                    total: 3000, status: 'delivered', createdAt: ts(400),
                    assignedTo: 'sara@delivery.com', deliveredAt: ts(50)
                },
            ];
            localStorage.setItem('userOrders', JSON.stringify(orders));
            localStorage.setItem('logiDemoSeeded', '1');
        }
    }
    seedDemoData();

    /* ════════════════════════════════════════════════════════
       2. DATA HELPERS
    ════════════════════════════════════════════════════════ */
    function getOrders()  { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    function saveOrders(o){ localStorage.setItem('userOrders', JSON.stringify(o)); }
    function getDrivers() { return JSON.parse(localStorage.getItem('deliveryDrivers') || '[]'); }

    function getActiveCount(email, orders) {
        return orders.filter(o =>
            o.assignedTo === email &&
            (o.status === 'processing' || o.status === 'shipped')
        ).length;
    }

    function escHtml(s) {
        if (!s) return '';
        return String(s)
            .replace(/&/g,'&amp;').replace(/</g,'&lt;')
            .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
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

    /* ════════════════════════════════════════════════════════
       3. NAME BADGE
    ════════════════════════════════════════════════════════ */
    const logiNameEl = document.getElementById('logiNameBadge');
    if (logiNameEl && user.name) {
        logiNameEl.textContent = user.name.split(' ')[0] + ' — Logistique';
    }

    /* ════════════════════════════════════════════════════════
       4. VIEW TABS
    ════════════════════════════════════════════════════════ */
    const viewTabs   = document.querySelectorAll('.view-tab');
    const viewPanels = document.querySelectorAll('.view-panel');

    viewTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            viewTabs.forEach(t   => t  .classList.remove('active'));
            viewPanels.forEach(p => p  .classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('panel-' + tab.dataset.view).classList.add('active');
            if (tab.dataset.view === 'stats') renderStats();
            if (tab.dataset.view === 'map')   renderMapView();
        });
    });

    /* ════════════════════════════════════════════════════════
       5. KPI CARDS
    ════════════════════════════════════════════════════════ */
    function updateKPIs(orders) {
        const pending   = orders.filter(o => o.status === 'pending').length;
        const active    = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length;
        const delivered = orders.filter(o => o.status === 'delivered').length;

        animateCounter('kpiTotal',     orders.length);
        animateCounter('kpiPending',   pending);
        animateCounter('kpiActive',    active);
        animateCounter('kpiDelivered', delivered);
    }

    function animateCounter(id, target) {
        const el = document.getElementById(id);
        if (!el) return;
        const start = parseInt(el.textContent) || 0;
        const diff  = target - start;
        const steps = 20;
        let step = 0;
        const interval = setInterval(() => {
            step++;
            el.textContent = Math.round(start + (diff * step / steps));
            if (step >= steps) {
                el.textContent = target;
                clearInterval(interval);
            }
        }, 18);
    }

    /* ════════════════════════════════════════════════════════
       6. KANBAN BOARD
    ════════════════════════════════════════════════════════ */
    function buildDriverOptions(orders, selectedEmail) {
        const drivers = getDrivers();
        let html = `<option value="">— Choisir un livreur —</option>`;
        drivers.forEach(d => {
            const busy = getActiveCount(d.email, orders);
            const sel  = d.email === selectedEmail ? 'selected' : '';
            const icon = d.vehicle === 'moto' ? '🏍' : d.vehicle === 'camion' ? '🚚' : '🚗';
            html += `<option value="${escHtml(d.email)}" ${sel}>${icon} ${escHtml(d.name)} (${busy} actif${busy > 1 ? 's' : ''})</option>`;
        });
        return html;
    }

    const ANNABA_ZONES = [
        'Annaba Centre', 'El Bouni', 'Sidi Amar', 'Berrahal', 
        'El Hadjar', 'Chetaïbi', 'Seraïdi', 'Annaba Ouest'
    ];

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

        const allOrders = getOrders();
        col.innerHTML = orders.map((o, i) => {
            const initial  = (o.userName || 'C').charAt(0).toUpperCase();
            const pillClass  = `pill-${o.issue ? 'issue' : o.status}`;
            const pillLabel  = o.issue ? '⚠ Problème' :
                               o.status === 'pending'    ? 'Validée' :
                               o.status === 'preparing'  ? 'Préparation' :
                               o.status === 'ready'      ? 'Prête' :
                               o.status === 'processing' ? 'En livraison' :
                               o.status === 'shipped'    ? 'En route' :
                               o.status === 'delivered'  ? 'Livrée' : o.status;

            const driver = getDrivers().find(d => d.email === o.assignedTo);

            const itemsHtml = (o.items || []).map(it =>
                `<div class="ok-prod-row"><i class="fa-solid fa-circle-dot"></i> ${escHtml(it.name)} ×${it.quantity}</div>`
            ).join('');

            const issueSection = o.issue ? `
                <div class="ok-issue-badge">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    ${o.issue.type === 'retard' ? 'Retard' : o.issue.type === 'absent' ? 'Client absent' : o.issue.type === 'non-livre' ? 'Non livrée' : 'Problème signalé'}
                    ${o.issue.note ? `— ${escHtml(o.issue.note)}` : ''}
                </div>` : '';

            let assignSection = '';
            
            if (o.status === 'pending') {
                assignSection = `
                    <div class="ok-assign">
                        <button class="btn-assign" onclick="sendToWarehouse('${o.orderId}')" style="background:var(--logi-purple);">
                            <i class="fa-solid fa-warehouse"></i> Envoyer au Stock
                        </button>
                    </div>`;
            } else if (o.status === 'preparing') {
                assignSection = `
                    <div class="ok-assign">
                        <button class="btn-assign" onclick="markReady('${o.orderId}')" style="background:var(--logi-green);">
                            <i class="fa-solid fa-check-double"></i> Marquer comme Prête
                        </button>
                    </div>`;
            } else if (o.status === 'ready') {
                assignSection = `
                    <div class="ok-assign">
                        <select class="driver-select" id="sel-${o.orderId}">
                            ${buildDriverOptions(allOrders, o.assignedTo)}
                        </select>
                        <button class="btn-assign" onclick="assignDriver('${o.orderId}')">
                            <i class="fa-solid fa-paper-plane"></i> Assigner Livreur
                        </button>
                    </div>`;
            } else if (o.status === 'processing' || o.status === 'shipped') {
                assignSection = `
                    <div class="ok-assign">
                        <div class="assigned-driver-tag">
                            <i class="fa-solid fa-truck-fast"></i>
                            ${driver ? escHtml(driver.name) : 'Livreur'}
                        </div>
                        <button class="btn-issue" onclick="openIssueModal('${o.orderId}')">
                            <i class="fa-solid fa-triangle-exclamation"></i> Problème
                        </button>
                    </div>`;
            } else if (o.status === 'delivered') {
                assignSection = `
                    <div class="ok-assign">
                        <div class="assigned-driver-tag">
                            <i class="fa-solid fa-circle-check"></i>
                            ${driver ? escHtml(driver.name) : 'Livrée'}
                        </div>
                    </div>`;
            }

            return `
            <div class="order-kanban-card" style="animation-delay:${(i * 60 + delay)}ms">
                <div class="ok-card-top">
                    <div class="ok-client">
                        <div class="ok-avatar">${initial}</div>
                        <div>
                            <div class="ok-client-name">${escHtml(o.userName || 'Client')}</div>
                            <div class="ok-order-ref">#${o.orderId} · ${timeAgo(o.createdAt)}</div>
                        </div>
                    </div>
                    <span class="status-pill ${pillClass}">${pillLabel}</span>
                </div>
                <div class="ok-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${escHtml(o.wilaya || 'Annaba')} — ${escHtml(o.address || '')}</span>
                </div>
                <div class="ok-products">${itemsHtml}</div>
                ${issueSection}
                ${assignSection}
            </div>`;
        }).join('');
    }

    function renderKanban() {
        const orders = getOrders();
        updateKPIs(orders);

        const pending    = orders.filter(o => o.status === 'pending');
        const preparing  = orders.filter(o => o.status === 'preparing');
        const inDelivery = orders.filter(o => o.status === 'ready' || o.status === 'processing' || o.status === 'shipped');
        const delivered  = orders.filter(o => o.status === 'delivered' || o.status === 'cancelled');

        renderColumn('colPending',    'colCountPending',    pending,    0);
        renderColumn('colPreparing',  'colCountPreparing',  preparing,  50);
        renderColumn('colActive',     'colCountActive',     inDelivery, 100);
        renderColumn('colDelivered',  'colCountDelivered',  delivered,  150);
    }

    /* ════════════════════════════════════════════════════════
       7. ASSIGN DRIVER (MANUAL)
    ════════════════════════════════════════════════════════ */
    window.assignDriver = function(orderId) {
        const sel = document.getElementById('sel-' + orderId);
        if (!sel || !sel.value) {
            notify('Veuillez sélectionner un livreur.', 'error');
            return;
        }
        const email   = sel.value;
        const drivers = getDrivers();
        const driver  = drivers.find(d => d.email === email);

        const orders = getOrders();
        const idx    = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].assignedTo = email;
        orders[idx].status     = 'processing';
        orders[idx].acceptedAt = new Date().toISOString();
        saveOrders(orders);

        notify(`✅ ${driver?.name || 'Livreur'} assigné à la commande #${orderId.slice(-6)}`, 'success');
        renderKanban();
    };

    /* ════════════════════════════════════════════════════════
       8. AUTO-ASSIGN (least loaded driver)
    ════════════════════════════════════════════════════════ */
    window.autoAssign = function(orderId) {
        const orders  = getOrders();
        const drivers = getDrivers();
        if (!drivers.length) { notify('Aucun livreur disponible.', 'error'); return; }

        // Find driver with fewest active deliveries
        let bestDriver = null;
        let minLoad    = Infinity;
        drivers.forEach(d => {
            const load = getActiveCount(d.email, orders);
            if (load < minLoad) { minLoad = load; bestDriver = d; }
        });
        if (!bestDriver) return;

        const idx = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].assignedTo = bestDriver.email;
        orders[idx].status     = 'processing';
        orders[idx].acceptedAt = new Date().toISOString();
        saveOrders(orders);

        showAutoToast(`⚡ Auto: ${bestDriver.name} assigné (${minLoad} course${minLoad !== 1 ? 's' : ''} active${minLoad !== 1 ? 's' : ''})`);
        renderKanban();
    };

    function showAutoToast(msg) {
        const toast   = document.getElementById('autoToast');
        const msgEl   = document.getElementById('autoToastMsg');
        if (!toast) return;
        msgEl.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    /* ════════════════════════════════════════════════════════
       9. ISSUE REPORTING
    ════════════════════════════════════════════════════════ */
    let currentIssueOrderId = null;
    let selectedIssueType   = null;

    window.openIssueModal = function(orderId) {
        currentIssueOrderId = orderId;
        selectedIssueType   = null;
        document.getElementById('issueModalSubtitle').textContent = `Commande #${orderId.slice(-8)}`;
        document.getElementById('issueNote').value = '';
        document.querySelectorAll('.issue-type-btn').forEach(b => b.classList.remove('selected'));
        document.getElementById('issueModalOverlay').classList.add('open');
    };

    window.selectIssueType = function(btn) {
        document.querySelectorAll('.issue-type-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedIssueType = btn.dataset.type;
    };

    const issueOverlay  = document.getElementById('issueModalOverlay');
    const issueClose    = document.getElementById('issueModalClose');
    const issueCancel   = document.getElementById('issueModalCancel');
    const issueConfirm  = document.getElementById('issueModalConfirm');

    function closeIssueModal() { issueOverlay.classList.remove('open'); }

    issueClose?.addEventListener('click',  closeIssueModal);
    issueCancel?.addEventListener('click', closeIssueModal);
    issueOverlay?.addEventListener('click', e => { if (e.target === issueOverlay) closeIssueModal(); });

    issueConfirm?.addEventListener('click', () => {
        if (!selectedIssueType) { notify('Choisissez un type de problème.', 'error'); return; }

        const note   = document.getElementById('issueNote').value.trim();
        const orders = getOrders();
        const idx    = orders.findIndex(o => o.orderId === currentIssueOrderId);
        if (idx === -1) return;

        orders[idx].issue = {
            type:       selectedIssueType,
            note:       note,
            reportedAt: new Date().toISOString(),
            reportedBy: user.email
        };
        saveOrders(orders);
        closeIssueModal();

        const labels = { retard:'Retard', absent:'Client absent', 'non-livre':'Non livrée', autre:'Autre problème' };
        notify(`⚠ Problème signalé : ${labels[selectedIssueType] || selectedIssueType}`, 'error');
        renderKanban();
    });

    window.reassignFromIssue = function() {
        if (!currentIssueOrderId) return;
        const orders = getOrders();
        const idx    = orders.findIndex(o => o.orderId === currentIssueOrderId);
        if (idx === -1) return;

        orders[idx].assignedTo = null;
        orders[idx].status     = 'ready';
        delete orders[idx].issue;
        saveOrders(orders);
        closeIssueModal();
        notify(`🔄 Commande #${currentIssueOrderId.slice(-6)} remise en attente de livraison.`, 'info');
        renderKanban();
    };

    /* ════════════════════════════════════════════════════════
       10. WAREHOUSE COORDINATION
    ════════════════════════════════════════════════════════ */
    window.sendToWarehouse = function(orderId) {
        const orders = getOrders();
        const idx = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].status = 'preparing';
        orders[idx].sentToWarehouseAt = new Date().toISOString();
        saveOrders(orders);
        
        notify(`📦 Commande #${orderId.slice(-6)} envoyée au magasinier pour préparation.`, 'info');
        renderKanban();
    };

    window.markReady = function(orderId) {
        const orders = getOrders();
        const idx = orders.findIndex(o => o.orderId === orderId);
        if (idx === -1) return;

        orders[idx].status = 'ready';
        orders[idx].markedReadyAt = new Date().toISOString();
        saveOrders(orders);

        notify(`✨ Commande #${orderId.slice(-6)} marquée comme prête à livrer !`, 'success');
        renderKanban();
    };

    /* ════════════════════════════════════════════════════════
       11. MAP VIEW
    ════════════════════════════════════════════════════════ */
    function renderMapView() {
        const orders  = getOrders();
        const active  = orders.filter(o => o.status === 'processing' || o.status === 'shipped');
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

        const drivers = getDrivers();
        listEl.innerHTML = active.map(o => {
            const driver = drivers.find(d => d.email === o.assignedTo);
            return `
            <div class="map-delivery-item">
                <div class="map-di-top">
                    <span class="map-di-ref">#${o.orderId.slice(-6)}</span>
                    <span class="status-pill pill-${o.status}" style="font-size:.68rem;padding:3px 9px;">
                        ${o.status === 'processing' ? 'En cours' : 'Expédiée'}
                    </span>
                </div>
                <div class="map-di-client">${escHtml(o.userName || 'Client')}</div>
                <div class="map-di-loc">
                    <i class="fa-solid fa-location-dot"></i>
                    ${escHtml(o.wilaya || '—')}, ${escHtml(o.address || '')}
                </div>
                ${driver ? `<div class="map-di-driver">
                    <i class="fa-solid fa-truck-fast"></i> ${escHtml(driver.name)}
                </div>` : ''}
            </div>`;
        }).join('');
    }

    /* ════════════════════════════════════════════════════════
       11. STATISTICS
    ════════════════════════════════════════════════════════ */
    function renderStats() {
        const orders  = getOrders();
        const drivers = getDrivers();

        const pending   = orders.filter(o => o.status === 'pending').length;
        const active    = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length;
        const delivered = orders.filter(o => o.status === 'delivered').length;
        const issues    = orders.filter(o => o.issue).length;
        const total     = orders.length;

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
        setT('lgIssues',    issues);

        // Bar chart: commandes par wilaya
        const wilayaMap = {};
        orders.forEach(o => {
            const w = o.wilaya || 'Inconnue';
            wilayaMap[w] = (wilayaMap[w] || 0) + 1;
        });
        const sortedWilayas = Object.entries(wilayaMap).sort((a, b) => b[1] - a[1]).slice(0, 6);
        const maxW = sortedWilayas[0]?.[1] || 1;
        const barChart = document.getElementById('wilayaBarChart');
        if (barChart) {
            barChart.innerHTML = sortedWilayas.map(([w, count]) => `
                <div class="bar-row">
                    <span class="bar-label">${escHtml(w)}</span>
                    <div class="bar-track">
                        <div class="bar-fill" style="width:${Math.round((count/maxW)*100)}%"></div>
                    </div>
                    <span class="bar-value">${count}</span>
                </div>`).join('') || '<p style="color:var(--text-light);font-size:.85rem;">Aucune donnée.</p>';
        }

        // Driver workload
        const dwEl = document.getElementById('driverWorkload');
        if (dwEl) {
            if (!drivers.length) {
                dwEl.innerHTML = '<p style="color:var(--text-light);font-size:.85rem;">Aucun livreur enregistré.</p>';
            } else {
                const maxActive = Math.max(...drivers.map(d => getActiveCount(d.email, orders)), 1);
                dwEl.innerHTML = drivers.map(d => {
                    const cnt = getActiveCount(d.email, orders);
                    const pct = Math.round((cnt / maxActive) * 100);
                    return `<div class="dwl-row">
                        <span class="dwl-name" title="${escHtml(d.name)}">${escHtml(d.name.split(' ')[0])}</span>
                        <div class="dwl-bar-track">
                            <div class="dwl-bar-fill" style="width:${pct}%;background:${cnt===0?'#e0e7ef':'linear-gradient(90deg,#22c55e,#16a34a)'}"></div>
                        </div>
                        <span class="dwl-count" style="color:${cnt===0?'#aaa':'#166534'}">${cnt}</span>
                    </div>`;
                }).join('');
            }
        }

        // Activity timeline
        const tlEl = document.getElementById('activityTimeline');
        if (tlEl) {
            const todayEvents = [];
            const today = new Date().toDateString();

            orders.forEach(o => {
                if (o.deliveredAt && new Date(o.deliveredAt).toDateString() === today) {
                    const driver = drivers.find(d => d.email === o.assignedTo);
                    todayEvents.push({ time: o.deliveredAt, type: 'success', text: `Commande #${o.orderId.slice(-6)} livrée par ${driver?.name?.split(' ')[0] || '?'}` });
                }
                if (o.acceptedAt && new Date(o.acceptedAt).toDateString() === today) {
                    const driver = drivers.find(d => d.email === o.assignedTo);
                    todayEvents.push({ time: o.acceptedAt, type: 'info', text: `Commande #${o.orderId.slice(-6)} assignée à ${driver?.name?.split(' ')[0] || '?'}` });
                }
                if (o.issue?.reportedAt && new Date(o.issue.reportedAt).toDateString() === today) {
                    todayEvents.push({ time: o.issue.reportedAt, type: 'danger', text: `Problème signalé sur #${o.orderId.slice(-6)} : ${o.issue.type}` });
                }
            });

            if (!todayEvents.length) {
                tlEl.innerHTML = '<p style="color:var(--text-light);font-size:.85rem;">Aucune activité aujourd\'hui.</p>';
            } else {
                todayEvents.sort((a, b) => new Date(b.time) - new Date(a.time));
                tlEl.innerHTML = todayEvents.slice(0, 8).map(ev => `
                    <div class="tl-item ${ev.type}">
                        <span class="tl-time">${timeAgo(ev.time)}</span>
                        <span class="tl-text">${escHtml(ev.text)}</span>
                    </div>`).join('');
            }
        }
    }

    function setT(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    /* ════════════════════════════════════════════════════════
       12. NOTIFICATION (uses global showNotification from script.js)
    ════════════════════════════════════════════════════════ */
    function notify(msg, type = 'success') {
        if (window.showNotification) window.showNotification(msg, type);
    }

    /* ════════════════════════════════════════════════════════
       13. POLLING (real-time refresh every 10s)
    ════════════════════════════════════════════════════════ */
    setInterval(renderKanban, 10000);
    window.addEventListener('storage', e => {
        if (e.key === 'userOrders') renderKanban();
    });

    /* ════════════════════════════════════════════════════════
       14. DASHBOARD RENDERING (SUMMARY)
    ════════════════════════════════════════════════════════ */
    function renderDashboard() {
        const orders = getOrders();
        const drivers = getDrivers();
        
        // 1. KPI cards already handled by renderKanban (which calls updateKPIs)
        
        // 2. Recent Orders Table
        const recentTable = document.getElementById('recentOrdersTable');
        if (recentTable) {
            const recent = orders.slice(-6).reverse(); // Last 6 orders
            if (recent.length === 0) {
                recentTable.innerHTML = `<p style="text-align:center;padding:20px;color:#aaa;" data-i18n="logi-no-recent">Aucune commande récente.</p>`;
            } else {
                recentTable.innerHTML = `
                <table class="data-table" style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <thead>
                        <tr style="text-align:left; border-bottom:2px solid #eee; font-size:0.85rem; color:#666;">
                            <th style="padding:12px;">ID</th>
                            <th style="padding:12px;" data-i18n="logi-th-client">Client</th>
                            <th style="padding:12px;" data-i18n="logi-th-status">Statut</th>
                            <th style="padding:12px;" data-i18n="logi-th-date">Date</th>
                            <th style="padding:12px;" data-i18n="logi-th-action">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${recent.map(o => `
                        <tr style="border-bottom:1px solid #f5f5f5; font-size:0.9rem;">
                            <td style="padding:12px; font-weight:700;">#${o.orderId.slice(-6)}</td>
                            <td style="padding:12px;">${escHtml(o.userName)}</td>
                            <td style="padding:12px;"><span class="status-pill pill-${o.status}">${o.status}</span></td>
                            <td style="padding:12px;">${timeAgo(o.createdAt)}</td>
                            <td style="padding:12px;"><button class="btn-auto" style="padding:5px 10px;" onclick="location.href='logistics-orders.html?id=${o.orderId}'" data-i18n="logi-btn-detail">Détail</button></td>
                        </tr>`).join('')}
                    </tbody>
                </table>`;
            }
        }

        // 3. Move Donut & Bar charts to their placeholders
        const donutOrig = document.querySelector('#panel-stats .stats-card:nth-child(1)');
        const barOrig   = document.querySelector('#panel-stats .stats-card:nth-child(2)');
        const donutDest = document.getElementById('donutCardPlaceholder');
        const barDest   = document.getElementById('barCardPlaceholder');

        if (donutOrig && donutDest) donutDest.appendChild(donutOrig);
        if (barOrig && barDest) barDest.appendChild(barOrig);
        
        if (typeof updateLanguage === 'function') updateLanguage();
    }

    /* ════════════════════════════════════════════════════════
       15. INIT
    ════════════════════════════════════════════════════════ */
    renderKanban();
    renderStats();
    renderDashboard();

});
