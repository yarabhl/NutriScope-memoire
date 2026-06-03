/**
 * NutriScope — Warehouse Order Preparation Logic (v5)
 * Implementation of the 35/65 Split View and Single Dynamic Button.
 * Backend-connected to PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    if (!user || !['warehouse', 'logistics'].includes(user.type) || !token) {
        window.location.href = 'account.html';
        return;
    }

    // State
    let selectedOrderId = null;
    let currentFilter = 'all';
    let cachedOrders = [];

    // DOM Elements
    const orderListContainer = document.getElementById('orderListContainer');
    const detailsContent = document.getElementById('detailsContent');
    const emptyState = document.getElementById('emptyState');
    const orderSearch = document.getElementById('orderSearch');

    // Translation Helper
    function t(key) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        return (translations[lang] && translations[lang][key]) ? translations[lang][key] : key;
    }

    async function fetchWarehouseOrders() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) throw new Error('Erreur API');
            cachedOrders = await res.json();
            renderOrderList();
            if (selectedOrderId) {
                showOrderDetails(selectedOrderId);
            }
        } catch (err) {
            console.error(err);
        }
    }

    /* ════════════════════════════════════════════════════════
       1. ORDER LIST (LEFT 35%)
     ════════════════════════════════════════════════════════ */

    window.renderOrderList = function() {
        const query = orderSearch ? orderSearch.value.toLowerCase() : '';

        let filtered = cachedOrders.filter(o => {
            const clientName = o.client_details?.name || o.client_details?.email || '';
            const matchesSearch = (o.id.toString().includes(query) || clientName.toLowerCase().includes(query));
            
            // Handle filters
            if (currentFilter === 'all') {
                return matchesSearch;
            }
            let targetStatus = '';
            if (currentFilter === 'preparing') targetStatus = 'pending';
            else if (currentFilter === 'packing') targetStatus = 'paid';
            else if (currentFilter === 'ready') targetStatus = 'warehouse';
            else targetStatus = currentFilter;

            return matchesSearch && o.status === targetStatus;
        });

        // Sort: newest first
        filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        if (filtered.length === 0) {
            orderListContainer.innerHTML = `<div style="text-align:center; padding:40px; color:#94a3b8; font-style:italic; font-size:0.9rem;">Aucune commande trouvée.</div>`;
            return;
        }

        orderListContainer.innerHTML = filtered.map(o => {
            const statusClass = getStatusPillClass(o.status);
            const statusLabel = getStatusLabel(o.status);
            const time = o.created_at ? new Date(o.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '14:30';
            const prodCount = (o.items || []).length;
            const clientName = o.client_details?.name || o.client_details?.email || 'Client';

            return `
                <div class="modern-order-card ${selectedOrderId === o.id ? 'active' : ''}" onclick="selectOrder(${o.id})">
                    <div class="card-header">
                        <span class="card-id">${t('wh-card-order')} #${o.id}</span>
                        <span class="card-time">${time}</span>
                    </div>
                    <span class="card-client">${t('wh-card-client')} : ${clientName}</span>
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
        const o = cachedOrders.find(x => x.id === id);
        if (!o) return;

        emptyState.style.display = 'none';
        detailsContent.style.display = 'flex';

        const clientName = o.client_details?.name || o.client_details?.email || '—';
        const clientPhone = o.delivery_phone || 'Non renseigné';
        const clientAddr = o.delivery_address || 'Non renseignée';

        // Update Header Info
        document.getElementById('detId').textContent = `${t('wh-card-order')} #${o.id}`;
        document.getElementById('detStatusPill').textContent = getStatusLabel(o.status);
        document.getElementById('detStatusPill').className = `pill ${getStatusPillClass(o.status)}`;
        
        document.getElementById('detClientName').textContent = clientName;
        document.getElementById('detClientPhone').textContent = clientPhone;
        document.getElementById('detClientAddr').textContent = clientAddr;

        // Update Product List
        const itemsContainer = document.getElementById('detItemsList');
        itemsContainer.innerHTML = (o.items || []).map(it => `
            <div class="product-mini-card">
                <div class="product-mini-img">📦</div>
                <div class="product-mini-info">
                    <h6>${it.product_details?.name_fr || 'Produit'}</h6>
                    <p>${it.product_details?.category || 'Standard'}</p>
                </div>
                <div class="product-mini-qty">x${it.quantity}</div>
            </div>
        `).join('');

        // Render Action Button
        renderActionButton(o);
    }

    function renderActionButton(o) {
        const footer = document.getElementById('detActionFooter');
        
        let primarySection = '';
        if (o.status === 'paid') {
            primarySection = `
                <div style="display:flex; flex-direction:column; gap:10px; width: 100%;">
                    <label style="font-size:0.75rem; font-weight:800; color:#94a3b8; text-transform:uppercase;">${t('wh-status-change')}</label>
                    <div style="display:flex; gap:12px; width: 100%;">
                        <button class="btn-primary" style="flex:1; padding:14px; background:#10b981; color:white; border:none; border-radius:12px; font-weight:600; cursor:pointer;" onclick="handleStatusUpdate(${o.id}, 'warehouse')">
                            <i class="fa-solid fa-check"></i> Marquer comme préparée & prête
                        </button>
                    </div>
                </div>
            `;
        } else if (o.status === 'warehouse') {
            primarySection = `
                <div style="width:100%; text-align:center; color:#10b981; font-weight:700; padding:15px; background:#f0fdf4; border-radius:12px; border:1px solid #d1fae5;">
                    <i class="fa-solid fa-circle-check"></i> Commande préparée et prête pour expédition.
                </div>
            `;
        } else {
            const statusLabels = {
                pending: 'En attente de validation logistique',
                logistics: 'Commande expédiée au Transit Hub',
                delivery: 'Commande en cours de livraison',
                delivered: 'Commande livrée avec succès',
                cancelled: 'Commande annulée'
            };
            const label = statusLabels[o.status] || o.status;
            primarySection = `
                <div style="width:100%; text-align:center; color:#64748b; font-weight:700; padding:15px; background:#f1f5f9; border-radius:12px; border:1px solid #cbd5e1;">
                    <i class="fa-solid fa-circle-info"></i> ${label}
                </div>
            `;
        }

        // Add the Manual Status Changer dropdown/button for full flexibility
        const manualSection = `
            <div style="display:flex; flex-direction:column; gap:8px; border-top:1.5px dashed #e2e8f0; padding-top:15px; margin-top:15px; width:100%;">
                <label style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase;"><i class="fa-solid fa-gears"></i> Modifier le statut manuellement</label>
                <div style="display:flex; gap:10px; width: 100%;">
                    <select id="manualStatusSelect" style="flex:1; padding:12px; border:1.5px solid #dde3ec; border-radius:12px; font-family:'Outfit'; font-size:0.9rem; font-weight:600; background:white; color:#1e293b;">
                        <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>🟡 En attente (Confirmée)</option>
                        <option value="paid" ${o.status === 'paid' ? 'selected' : ''}>🏭 En préparation (À préparer)</option>
                        <option value="warehouse" ${o.status === 'warehouse' ? 'selected' : ''}>📦 Prête (Préparée)</option>
                        <option value="logistics" ${o.status === 'logistics' ? 'selected' : ''}>🚚 Transit Hub (Expédiée)</option>
                        <option value="delivery" ${o.status === 'delivery' ? 'selected' : ''}>🏍 En cours de livraison</option>
                        <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>✅ Livrée</option>
                        <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>❌ Annulée</option>
                    </select>
                    <button class="btn-primary" style="padding:12px 20px; background:#10b981; color:white; border:none; border-radius:12px; font-weight:700; cursor:pointer;" onclick="triggerManualStatusUpdate(${o.id})">
                        Appliquer
                    </button>
                </div>
            </div>
        `;

        footer.innerHTML = `
            <div style="display:flex; flex-direction:column; width:100%;">
                ${primarySection}
                ${manualSection}
            </div>
        `;
    }

    /* ════════════════════════════════════════════════════════
       3. WORKFLOW LOGIC
     ════════════════════════════════════════════════════════ */

    window.handleStatusUpdate = async function(id, nextStatus) {
        try {
            const res = await fetch(`http://127.0.0.1:8080/api/orders/${id}/status/`, {
                method: 'PATCH',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: nextStatus })
            });

            if (res.ok) {
                if (window.showNotification) window.showNotification('✅ Statut mis à jour avec succès !', 'success');
                fetchWarehouseOrders();
            } else {
                const data = await res.json();
                alert(data.error || 'Erreur lors de la mise à jour');
            }
        } catch (err) {
            console.error(err);
        }
    };

    window.triggerManualStatusUpdate = async function(id) {
        const select = document.getElementById('manualStatusSelect');
        if (!select) return;
        const nextStatus = select.value;
        await handleStatusUpdate(id, nextStatus);
    };

    /* ════════════════════════════════════════════════════════
       4. HELPERS & FILTERS
     ════════════════════════════════════════════════════════ */

    function getStatusLabel(status) {
        switch(status) {
            case 'pending': return 'Confirmée';
            case 'paid': return 'À préparer';
            case 'warehouse': return 'Préparée';
            case 'logistics': return 'Transit Hub';
            case 'delivery': return 'En livraison';
            case 'delivered': return 'Livrée';
            case 'cancelled': return 'Annulée';
            default: return status;
        }
    }

    function getStatusPillClass(status) {
        switch(status) {
            case 'pending': return 'pill-gray';
            case 'paid': return 'pill-orange';
            case 'warehouse': return 'pill-green';
            case 'logistics': return 'pill-blue';
            case 'delivery': return 'pill-blue';
            case 'delivered': return 'pill-green';
            case 'cancelled': return 'pill-gray';
            default: return 'pill-gray';
        }
    }

    window.setFilter = function(f, btn) {
        currentFilter = f;
        document.querySelectorAll('.search-filter-area .pill').forEach(p => p.classList.remove('active'));
        if (btn) {
            btn.classList.add('active');
        } else {
            // Find pill automatically
            const allPills = document.querySelectorAll('.search-filter-area .pill');
            allPills.forEach(p => {
                if (p.getAttribute('onclick')?.includes(`'${f}'`)) {
                    p.classList.add('active');
                }
            });
        }
        renderOrderList();
    };

    if (orderSearch) {
        orderSearch.addEventListener('input', renderOrderList);
    }

    // Initial load
    fetchWarehouseOrders();

    // Auto-refresh every 10s
    setInterval(fetchWarehouseOrders, 10000);
});
