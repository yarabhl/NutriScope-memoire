/**
 * NutriScope — Warehouse Order Preparation Logic (v4)
 * Implementation of the 35/65 Split View and Single Dynamic Button.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || !['warehouse', 'logistics'].includes(user.type)) {
        window.location.href = 'account.html';
        return;
    }

    // State
    let selectedOrderId = null;
    let currentFilter = 'all';

    // DOM Elements
    const orderListContainer = document.getElementById('orderListContainer');
    const detailsContent = document.getElementById('detailsContent');
    const emptyState = document.getElementById('emptyState');

    // Data Helpers
    function getOrders() { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    
    // Translation Helper
    function t(key) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        return (translations[lang] && translations[lang][key]) ? translations[lang][key] : key;
    }

    function saveOrders(o) { 
        localStorage.setItem('userOrders', JSON.stringify(o));
        renderOrderList();
        if (selectedOrderId) showOrderDetails(selectedOrderId);
    }

    /* ════════════════════════════════════════════════════════
       1. ORDER LIST (LEFT 35%)
    ════════════════════════════════════════════════════════ */

    window.renderOrderList = function() {
        const orders = getOrders();
        const query = document.getElementById('orderSearch').value.toLowerCase();

        let filtered = orders.filter(o => {
            const matchesSearch = (o.orderId.toLowerCase().includes(query) || (o.userName || '').toLowerCase().includes(query));
            
            // Handle filters
            if (currentFilter === 'all') {
                // In "All", hide only delivered orders to keep it clean, but keep "shipped" for history
                return matchesSearch && o.status !== 'delivered';
            }
            return matchesSearch && o.status === currentFilter;
        });

        // Sort: newest first
        filtered.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));

        if (filtered.length === 0) {
            orderListContainer.innerHTML = `<div style="text-align:center; padding:40px; color:#94a3b8; font-style:italic; font-size:0.9rem;">Aucune commande trouvée.</div>`;
            return;
        }

        orderListContainer.innerHTML = filtered.map(o => {
            const statusClass = getStatusPillClass(o.status);
            const statusLabel = getStatusLabel(o.status);
            const time = o.createdAt ? new Date(o.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '14:30';
            const prodCount = (o.items || []).length;

            return `
                <div class="modern-order-card ${selectedOrderId === o.orderId ? 'active' : ''}" onclick="selectOrder('${o.orderId}')">
                    <div class="card-header">
                        <span class="card-id">${t('wh-card-order')} #${o.orderId.slice(-4)}</span>
                        <span class="card-time">${time}</span>
                    </div>
                    <span class="card-client">${t('wh-card-client')} : ${o.userName || 'Client'}</span>
                    <div class="card-meta">
                        <span class="card-prods">${prodCount} ${t('wh-card-products')}</span>
                        <span class="pill ${statusClass}">${statusLabel}</span>
                    </div>
                </div>
            `;
        }).join('');
    };

    /* ════════════════════════════════════════════════════════
       2. ORDER DETAILS (RIGHT 65%)
    ════════════════════════════════════════════════════════ */

    window.selectOrder = function(id) {
        selectedOrderId = id;
        renderOrderList();
        showOrderDetails(id);
    };

    function showOrderDetails(id) {
        const orders = getOrders();
        const o = orders.find(x => x.orderId === id);
        if (!o) return;

        emptyState.style.display = 'none';
        detailsContent.style.display = 'flex';

        // Update Header Info
        document.getElementById('detId').textContent = `${t('wh-card-order')} #${o.orderId.slice(-4)}`;
        document.getElementById('detStatusPill').textContent = getStatusLabel(o.status);
        document.getElementById('detStatusPill').className = `pill ${getStatusPillClass(o.status)}`;
        
        document.getElementById('detClientName').textContent = o.userName || '—';
        document.getElementById('detClientPhone').textContent = o.userPhone || '0555 00 00 00';
        document.getElementById('detClientAddr').textContent = o.userAddress || 'Annaba, Algérie';

        // Update Product List
        const itemsContainer = document.getElementById('detItemsList');
        itemsContainer.innerHTML = (o.items || []).map(it => `
            <div class="product-mini-card">
                <div class="product-mini-img">${it.emoji || '📦'}</div>
                <div class="product-mini-info">
                    <h6>${it.name || 'Produit'}</h6>
                    <p>${it.category || 'Standard'}</p>
                </div>
                <div class="product-mini-qty">x${it.quantity || 1}</div>
            </div>
        `).join('');

        // Render Action Button
        renderActionButton(o);
    }

    function renderActionButton(o) {
        const footer = document.getElementById('detActionFooter');
        
        const statuses = [
            { id: 'preparing', label: 'En attente', class: 'pill-gray' },
            { id: 'packing',   label: 'En préparation', class: 'pill-orange' },
            { id: 'ready',     label: 'Prête pour livraison', class: 'pill-green' },
            { id: 'shipped',   label: 'En livraison', class: 'pill-blue' }
        ];

        let optionsHtml = statuses.map(s => `
            <option value="${s.id}" ${o.status === s.id ? 'selected' : ''}>${s.label}</option>
        `).join('');

        footer.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:10px;">
                <label style="font-size:0.75rem; font-weight:800; color:#94a3b8; text-transform:uppercase;">${t('wh-status-change')}</label>
                <div style="display:flex; gap:12px;">
                    <select class="wh-action-btn" style="flex:1; padding:12px; text-align:left; background:#f8fafc; color:#1e293b; border:1.5px solid #e2e8f0; appearance: none; -webkit-appearance: none; cursor:pointer;" onchange="handleStatusUpdate('${o.orderId}', this.value)">
                        ${optionsHtml}
                    </select>
                    <div style="width:48px; height:48px; background:#f0fdf4; color:#10b981; border-radius:12px; display:flex; align-items:center; justify-content:center; border:1.5px solid #d1fae5;">
                        <i class="fa-solid fa-rotate"></i>
                    </div>
                </div>
            </div>
        `;
    }

    /* ════════════════════════════════════════════════════════
       3. WORKFLOW LOGIC
    ════════════════════════════════════════════════════════ */

    window.handleStatusUpdate = function(id, nextStatus) {
        const orders = getOrders();
        const idx = orders.findIndex(x => x.orderId === id);
        if (idx === -1) return;

        orders[idx].status = nextStatus;
        orders[idx].updatedAt = new Date().toISOString();

        // If shipped, we can simulate a disappearance or move to history
        if (nextStatus === 'shipped') {
            if (window.showNotification) window.showNotification('🚚 Commande en livraison !', 'info');
        } else if (nextStatus === 'ready') {
            if (window.showNotification) window.showNotification('✅ Commande prête !', 'success');
        }

        saveOrders(orders);
    };

    /* ════════════════════════════════════════════════════════
       4. HELPERS & FILTERS
    ════════════════════════════════════════════════════════ */

    function getStatusLabel(status) {
        switch(status) {
            case 'preparing': return t('wh-status-waiting');
            case 'packing':   return t('wh-status-packing');
            case 'processing': return t('wh-status-packing'); // Map legacy processing to packing
            case 'ready':     return t('wh-status-ready');
            case 'shipped':   return t('wh-status-shipped');
            default: return status;
        }
    }

    function getStatusPillClass(status) {
        switch(status) {
            case 'preparing': return 'pill-gray';
            case 'packing':   return 'pill-orange';
            case 'ready':     return 'pill-green';
            case 'shipped':   return 'pill-blue';
            default: return 'pill-gray';
        }
    }

    window.setFilter = function(f) {
        currentFilter = f;
        document.querySelectorAll('.order-list-pane .pill').forEach(p => p.classList.remove('active'));
        // Find the button that was clicked or matching
        renderOrderList();
    };

    // Initial load
    renderOrderList();

    // Auto-refresh every 10s
    setInterval(renderOrderList, 10000);
});
