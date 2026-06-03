/**
 * NutriScope — Warehouse Stock Management Logic (v5)
 * Database-connected to PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    const allowedRoles = ['warehouse', 'logistics'];
    
    if (!user || !allowedRoles.includes(user.type) || !token) {
        window.location.href = 'account.html';
        return;
    }

    // Set name badge
    const badge = document.getElementById('whNameBadge');
    if (badge) {
        badge.textContent = user.name || "Magasinier Officiel";
    }

    // State
    let cachedProducts = [];
    let currentEditingId = null;

    // Toast Notification helper
    function showWhToast(msg, type = 'success') {
        const toast = document.getElementById('whToast');
        const icon = document.getElementById('whToastIcon');
        const text = document.getElementById('whToastMsg');
        if (!toast) return;

        toast.className = `wh-toast show ${type}`;
        text.textContent = msg;
        
        if (type === 'success') {
            icon.className = 'fa-solid fa-circle-check';
        } else if (type === 'warning') {
            icon.className = 'fa-solid fa-triangle-exclamation';
        } else {
            icon.className = 'fa-solid fa-circle-info';
        }

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Fetch Products from API
    async function fetchProducts() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/products/', {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });
            if (!res.ok) throw new Error('Erreur de chargement des produits');
            cachedProducts = await res.json();
            renderAll();
        } catch (err) {
            console.error(err);
            showWhToast(err.message, 'warning');
        }
    }

    // ── 🔹 1. UPDATE KPIs ──
    function updateKPIs() {
        const low = cachedProducts.filter(p => p.quantity > 0 && p.quantity <= 10).length;
        const rupture = cachedProducts.filter(p => p.quantity === 0).length;
        
        document.getElementById('statTotalProds').textContent = cachedProducts.length;
        document.getElementById('statLowStock').textContent = low;
        document.getElementById('statRupture').textContent = rupture;
        document.getElementById('statUpdatedToday').textContent = cachedProducts.length > 0 ? "Actif" : "0";
    }

    // ── 🔹 2. RENDER TABLE ──
    window.applyFilters = function() {
        const query = document.getElementById('whSearchInput').value.toLowerCase();
        const status = document.getElementById('filterStatus').value;
        const category = document.getElementById('filterCategory').value;
        
        const filtered = cachedProducts.filter(p => {
            const name = p.name_fr || p.name_en || '';
            const matchesQuery = name.toLowerCase().includes(query);
            
            // Map category select slugs to database slugs
            let matchesCategory = true;
            if (category !== 'all') {
                const catSlug = p.category_details?.slug || '';
                if (category === 'primaire') matchesCategory = catSlug.includes('primaire');
                else if (category === 'artisanal') matchesCategory = catSlug.includes('artisanaux');
                else if (category === 'biologique') matchesCategory = catSlug.includes('bio') || catSlug.includes('naturel');
                else if (category === 'transforme') matchesCategory = catSlug.includes('transformateur');
            }
            
            let matchesStatus = true;
            if (status === 'instock') matchesStatus = p.quantity > 10;
            else if (status === 'low') matchesStatus = p.quantity > 0 && p.quantity <= 10;
            else if (status === 'rupture') matchesStatus = p.quantity === 0;

            return matchesQuery && matchesCategory && matchesStatus;
        });

        renderTable(filtered);
    };

    function renderTable(data) {
        const tbody = document.getElementById('whProductTableBody');
        if (!tbody) return;

        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#aaa;"><i class="fa-solid fa-box-open" style="font-size:2.5rem; display:block; margin-bottom:10px;"></i>Aucun produit ne correspond.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map(p => {
            const status = p.quantity === 0 ? 'rupture' : (p.quantity <= 10 ? 'low' : 'ok');
            const statusLabel = { ok: '🟢 OK', low: '🟡 FAIBLE', rupture: '🔴 RUPTURE' }[status];
            const name = p.name_fr || p.name_en || 'Produit';
            const catName = p.category_details?.name_fr || 'Général';
            const price = parseFloat(p.price).toFixed(2);
            
            const lastUpdate = p.created_at ? new Date(p.created_at).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';

            return `
                <tr style="border-bottom:1px solid #f0f0f0;">
                    <td style="padding:15px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="font-size:1.2rem;">🍯</span>
                            <div>
                                <span style="font-weight:700; display:block;">${name}</span>
                                <span style="font-size:0.75rem; color:#94a3b8;">Ref #${p.id} • ${price} DA</span>
                            </div>
                        </div>
                    </td>
                    <td style="padding:15px; font-size:0.85rem; color:#666;">${catName}</td>
                    <td style="padding:15px; font-weight:900; font-size:1.1rem; color:var(--wh-primary);">${p.quantity}</td>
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

    // ── 🔹 3. ALERTES ──
    function renderAlerts() {
        const container = document.getElementById('whAlertList');
        if (!container) return;

        const alerts = [];
        cachedProducts.forEach(p => {
            const name = p.name_fr || p.name_en;
            if (p.quantity === 0) {
                alerts.push({ type: 'danger', msg: `❌ <strong>${name}</strong> est en rupture de stock !` });
            } else if (p.quantity <= 10) {
                alerts.push({ type: 'warning', msg: `⚠ <strong>${name}</strong> bientôt en rupture (${p.quantity} restants)` });
            }
        });

        if (alerts.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#aaa; font-size:0.9rem;">Aucune alerte critique. Tous les stocks sont OK ! 👍</p>';
            return;
        }

        container.innerHTML = alerts.map(a => `
            <div style="padding:10px 15px; border-radius:10px; margin-bottom:10px; font-size:0.85rem; border:1px solid; ${a.type === 'danger' ? 'background:#fee2e2; color:#991b1b; border-color:#fecaca;' : 'background:#fffbeb; color:#92400e; border-color:#fde68a;'}">
                ${a.msg}
            </div>
        `).join('');
    }

    // ── 🔹 4. FLUX COMMANDES (Simulation logs pour Magasinier) ──
    function renderOrderSyncList() {
        const container = document.getElementById('whOrderSyncList');
        if (!container) return;

        container.innerHTML = `
            <div style="padding:10px; background:#f8fafb; border-radius:8px; font-size:0.8rem; color:#64748b; line-height:1.4;">
                <i class="fa-solid fa-circle-check" style="color:#22c55e; margin-right:5px;"></i> Base de données connectée. Mises à jour en direct actives.
            </div>
        `;
    }

    // Quick Adjust Stock Quantity via API
    window.quickAdjust = async function(id, delta) {
        const prod = cachedProducts.find(p => p.id == id);
        if (!prod) return;

        const newQty = Math.max(0, prod.quantity + delta);

        try {
            const res = await fetch(`http://127.0.0.1:8080/api/products/${id}/`, {
                method: 'PATCH',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ quantity: newQty })
            });

            if (res.ok) {
                showWhToast('🟢 Stock mis à jour avec succès !');
                fetchProducts();
            } else {
                throw new Error('Erreur de mise à jour');
            }
        } catch (err) {
            console.error(err);
            showWhToast(err.message, 'warning');
        }
    };

    // Delete Product via API
    window.deleteProduct = async function(id) {
        if (!confirm('Supprimer ce produit définitivement ?')) return;

        try {
            const res = await fetch(`http://127.0.0.1:8080/api/products/${id}/`, {
                method: 'DELETE',
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });

            if (res.ok) {
                showWhToast('🟢 Produit supprimé définitivement', 'success');
                fetchProducts();
            } else {
                throw new Error('Erreur lors de la suppression');
            }
        } catch (err) {
            console.error(err);
            showWhToast(err.message, 'warning');
        }
    };

    // Edit Product modal management
    window.openEditModal = function(id) {
        currentEditingId = id;
        const p = cachedProducts.find(x => x.id == id);
        if (!p) return;

        document.getElementById('modalTitle').textContent = "Modifier le Stock";
        document.getElementById('modalSubtitle').textContent = "Mettre à jour la quantité en stock.";
        document.getElementById('modalProductName').value = p.name_fr || p.name_en;
        document.getElementById('modalProductQty').value = p.quantity;
        document.getElementById('modalProductThreshold').value = 10;
        document.getElementById('modalProductEmoji').value = "🍯";
        
        document.getElementById('modalProductName').disabled = true; // Protect name
        document.getElementById('modalProductCat').disabled = true;  // Protect category
        
        document.getElementById('addProductModal').classList.add('open');
    };

    window.closeAddProductModal = function() {
        document.getElementById('addProductModal').classList.remove('open');
    };

    window.saveProduct = async function() {
        const qty = parseInt(document.getElementById('modalProductQty').value) || 0;

        if (currentEditingId) {
            try {
                const res = await fetch(`http://127.0.0.1:8080/api/products/${currentEditingId}/`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': 'Bearer ' + token,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ quantity: qty })
                });

                if (res.ok) {
                    showWhToast('🟢 Modifications enregistrées avec succès !');
                    closeAddProductModal();
                    fetchProducts();
                } else {
                    throw new Error('Erreur de modification');
                }
            } catch (err) {
                console.error(err);
                showWhToast(err.message, 'warning');
            }
        }
    };

    window.openAddProductModal = function() {
        showWhToast("ℹ Seuls les producteurs peuvent lister de nouveaux articles.", "info");
    };

    function renderAll() {
        updateKPIs();
        applyFilters();
        renderAlerts();
        renderOrderSyncList();
    }

    // Initial load
    fetchProducts();
    
    // Auto-refresh every 8s
    setInterval(fetchProducts, 8000);
});
