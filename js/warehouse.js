document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const allowedRoles = ['warehouse', 'logistics'];
    if (!user || !allowedRoles.includes(user.type)) {
        window.location.href = 'account.html';
        return;
    }

    // Data Helpers
    function getStock() { return JSON.parse(localStorage.getItem('whStock') || '[]'); }
    function saveStock(s) { localStorage.setItem('whStock', JSON.stringify(s)); }
    function getOrders() { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    function saveOrders(o) { localStorage.setItem('userOrders', JSON.stringify(o)); }

    // Constants
    const CATEGORIES = {
        primaire: 'Primaire',
        artisanal: 'Artisanal',
        biologique: 'Biologique',
        transforme: 'Transformé'
    };

    // ── 🔹 1. UPDATE KPIs ──
    function updateKPIs() {
        const stock = getStock();
        const low = stock.filter(p => p.qty > 0 && p.qty <= (p.threshold || 5)).length;
        const rupture = stock.filter(p => p.qty === 0).length;
        
        // Updated today calculation
        const today = new Date().toLocaleDateString();
        const updatedToday = stock.filter(p => p.updatedAt && new Date(p.updatedAt).toLocaleDateString() === today).length;

        document.getElementById('statTotalProds').textContent = stock.length;
        document.getElementById('statLowStock').textContent = low;
        document.getElementById('statRupture').textContent = rupture;
        document.getElementById('statUpdatedToday').textContent = updatedToday;
    }

    // ── 🔹 2. RENDER TABLE ──
    window.applyFilters = function() {
        const query = document.getElementById('whSearchInput').value.toLowerCase();
        const status = document.getElementById('filterStatus').value;
        const category = document.getElementById('filterCategory').value;
        
        const stock = getStock();
        const filtered = stock.filter(p => {
            const matchesQuery = p.name.toLowerCase().includes(query);
            const matchesCategory = category === 'all' || p.category === category;
            
            let matchesStatus = true;
            if (status === 'instock') matchesStatus = p.qty > (p.threshold || 5);
            else if (status === 'low') matchesStatus = p.qty > 0 && p.qty <= (p.threshold || 5);
            else if (status === 'rupture') matchesStatus = p.qty === 0;

            return matchesQuery && matchesCategory && matchesStatus;
        });

        renderTable(filtered);
    };

    function renderTable(data) {
        const tbody = document.getElementById('whProductTableBody');
        if (!tbody) return;

        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#aaa;">Aucun produit ne correspond aux filtres.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map(p => {
            const status = p.qty === 0 ? 'rupture' : (p.qty <= (p.threshold || 5) ? 'low' : 'ok');
            const statusLabel = { ok: '🟢 OK', low: '🟡 FAIBLE', rupture: '🔴 RUPTURE' }[status];
            const lastUpdate = p.updatedAt ? new Date(p.updatedAt).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';

            return `
                <tr style="border-bottom:1px solid #f0f0f0;">
                    <td style="padding:15px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="font-size:1.2rem;">${p.emoji || '📦'}</span>
                            <span style="font-weight:700;">${p.name}</span>
                        </div>
                    </td>
                    <td style="padding:15px; font-size:0.85rem; color:#666;">${CATEGORIES[p.category] || p.category}</td>
                    <td style="padding:15px; font-weight:900;">${p.qty}</td>
                    <td style="padding:15px;"><span class="status-pill pill-${status}" style="font-size:0.75rem;">${statusLabel}</span></td>
                    <td style="padding:15px; font-size:0.8rem; color:#888;">${lastUpdate}</td>
                    <td style="padding:15px;">
                        <div style="display:flex; gap:5px;">
                            <button class="qty-btn plus" title="Ajouter stock" onclick="quickAdjust('${p.id}', 10)"><i class="fa-solid fa-plus"></i></button>
                            <button class="qty-btn" title="Modifier" onclick="openEditModal('${p.id}')"><i class="fa-solid fa-pen"></i></button>
                            <button class="qty-btn minus" title="Supprimer" onclick="deleteProduct('${p.id}')" style="background:#fee2e2; color:#ef4444;"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // ── 🔹 6. AUTOMATISATION (Sync Orders) ──
    function autoSyncOrders() {
        const orders = getOrders();
        const stock = getStock();
        let changed = false;
        const syncLogs = [];

        orders.forEach(order => {
            // Deduct stock for orders that are validated but not yet deducted
            if ((order.status === 'preparing' || order.status === 'ready' || order.status === 'processing') && !order.stockDeducted) {
                order.items.forEach(item => {
                    const product = stock.find(p => p.name.toLowerCase() === item.name.toLowerCase());
                    if (product) {
                        product.qty = Math.max(0, product.qty - item.quantity);
                        product.updatedAt = new Date().toISOString();
                        syncLogs.push(`Commande #${order.orderId.slice(-4)}: -${item.quantity} ${product.name}`);
                        changed = true;
                    }
                });
                order.stockDeducted = true;
                changed = true;
            }
        });

        if (changed) {
            saveOrders(orders);
            saveStock(stock);
            renderAll();
            renderSyncLogs(syncLogs);
        }
    }

    function renderSyncLogs(logs) {
        const container = document.getElementById('whOrderSyncList');
        if (!container || logs.length === 0) return;
        
        logs.forEach(msg => {
            const div = document.createElement('div');
            div.style = "padding:8px 12px; font-size:0.8rem; border-left:3px solid var(--wh-amber); background:#fffbeb; margin-bottom:5px; border-radius:4px;";
            div.innerHTML = `<strong>🔄 AUTO:</strong> ${msg}`;
            container.prepend(div);
            if (container.children.length > 5) container.lastChild.remove();
        });
    }

    // ── 🔹 7. ALERTES ──
    function renderAlerts() {
        const stock = getStock();
        const container = document.getElementById('whAlertList');
        if (!container) return;

        const alerts = [];
        stock.forEach(p => {
            if (p.qty === 0) alerts.push({ type: 'danger', msg: `❌ <strong>${p.name}</strong> est en rupture de stock !` });
            else if (p.qty <= (p.threshold || 5)) alerts.push({ type: 'warning', msg: `⚠ <strong>${p.name}</strong> bientôt en rupture (${p.qty} restants)` });
        });

        if (alerts.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#aaa; font-size:0.9rem;">Aucune alerte critique.</p>';
            return;
        }

        container.innerHTML = alerts.map(a => `
            <div style="padding:10px 15px; border-radius:10px; margin-bottom:10px; font-size:0.85rem; border:1px solid; ${a.type === 'danger' ? 'background:#fee2e2; color:#991b1b; border-color:#fecaca;' : 'background:#fffbeb; color:#92400e; border-color:#fde68a;'}">
                ${a.msg}
            </div>
        `).join('');
    }

    // Actions
    window.quickAdjust = function(id, delta) {
        const stock = getStock();
        const idx = stock.findIndex(p => p.id === id);
        if (idx !== -1) {
            stock[idx].qty += delta;
            stock[idx].updatedAt = new Date().toISOString();
            saveStock(stock);
            renderAll();
        }
    };

    window.deleteProduct = function(id) {
        if (!confirm('Supprimer ce produit définitivement ?')) return;
        const stock = getStock().filter(p => p.id !== id);
        saveStock(stock);
        renderAll();
    };

    let currentEditingId = null;
    window.openEditModal = function(id) {
        currentEditingId = id;
        const p = getStock().find(x => x.id === id);
        if (!p) return;

        document.getElementById('modalTitle').textContent = "Modifier Stock";
        document.getElementById('modalProductName').value = p.name;
        document.getElementById('modalProductCat').value = p.category;
        document.getElementById('modalProductQty').value = p.qty;
        document.getElementById('modalProductThreshold').value = p.threshold || 5;
        document.getElementById('modalProductEmoji').value = p.emoji || '📦';
        
        document.getElementById('addProductModal').classList.add('open');
    };

    window.saveProduct = function() {
        const stock = getStock();
        const name = document.getElementById('modalProductName').value;
        const qty = parseInt(document.getElementById('modalProductQty').value) || 0;
        const threshold = parseInt(document.getElementById('modalProductThreshold').value) || 5;
        const cat = document.getElementById('modalProductCat').value;
        const emoji = document.getElementById('modalProductEmoji').value;

        if (currentEditingId) {
            const idx = stock.findIndex(p => p.id === currentEditingId);
            if (idx !== -1) {
                stock[idx] = { ...stock[idx], name, qty, threshold, category: cat, emoji, updatedAt: new Date().toISOString() };
            }
        } else {
            stock.push({
                id: 'p' + Date.now(),
                name, qty, threshold, category: cat, emoji,
                updatedAt: new Date().toISOString()
            });
        }

        saveStock(stock);
        document.getElementById('addProductModal').classList.remove('open');
        renderAll();
    };

    window.openAddProductModal = function() {
        currentEditingId = null;
        document.getElementById('modalTitle').textContent = "Ajouter Produit";
        document.getElementById('modalProductName').value = "";
        document.getElementById('modalProductQty').value = "";
        document.getElementById('addProductModal').classList.add('open');
    };

    function renderAll() {
        updateKPIs();
        applyFilters();
        renderAlerts();
    }

    // Initial load
    renderAll();

    // Auto Sync Loop
    setInterval(autoSyncOrders, 5000);
    window.addEventListener('storage', renderAll);
});
