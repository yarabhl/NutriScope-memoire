/**
 * NutriScope – Financial Agent Logic (v3)
 * Connected to live Django REST + PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    if (!user || user.type !== 'agent' || !token) {
        window.location.href = 'account.html';
        return;
    }

    // State
    let selectedOrderId = null;
    let currentFilter = 'all';
    let cachedOrders = [];

    // UI Elements
    const paymentList = document.getElementById('paymentList');
    const detailsContent = document.getElementById('detailsContent');
    const emptyState = document.getElementById('emptyState');
    const agentNameEl = document.getElementById('agentName');
    if (agentNameEl) agentNameEl.textContent = user.name || user.email;

    /* ════════════════════════════════════════════════════════
       1. DATA FETCHING
     ════════════════════════════════════════════════════════ */
    async function fetchAgentData() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (res.ok) {
                cachedOrders = await res.json();
                updateKPIs();
                renderPaymentList();
                if (selectedOrderId) {
                    showDetails(selectedOrderId);
                }
            }
        } catch (err) {
            console.error(err);
        }
    }

    /* ════════════════════════════════════════════════════════
       2. STATS CALCULATION
     ════════════════════════════════════════════════════════ */
    function updateKPIs() {
        const now = new Date();
        const startOfDay = new Date(now.setHours(0,0,0,0));
        const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

        let totalDay = 0;
        let totalWeek = 0;
        let totalComm = 0;
        let toPayDrivers = 0;
        let count = 0;

        cachedOrders.forEach(o => {
            const paymentStatus = o.payment_details?.status;
            if (paymentStatus === 'paid') {
                const total = parseFloat(o.total_price || 0);
                const date = new Date(o.updated_at || o.created_at);
                
                if (date >= startOfDay) totalDay += total;
                if (date >= startOfWeek) totalWeek += total;
                
                // Commission (5% of total minus delivery)
                const delivery = 300; 
                const base = Math.max(0, total - delivery);
                totalComm += base * 0.05;
                
                // If the delivery is marked as completed but driver settlement hasn't completed
                const driverPaid = o.delivery_assignment?.delivery_time !== null;
                if (!driverPaid && o.status === 'delivered') {
                    toPayDrivers += delivery;
                }
                count++;
            }
        });

        document.getElementById('statDay').textContent = `${totalDay.toLocaleString()} DA`;
        document.getElementById('statWeek').textContent = `${totalWeek.toLocaleString()} DA`;
        document.getElementById('statComm').textContent = `${Math.round(totalComm).toLocaleString()} DA`;
        document.getElementById('statDrivers').textContent = `${toPayDrivers.toLocaleString()} DA`;
        document.getElementById('statCount').textContent = count;
    }

    /* ════════════════════════════════════════════════════════
       3. PAYMENT LIST
     ════════════════════════════════════════════════════════ */
    window.renderPaymentList = function() {
        let filtered = cachedOrders.filter(o => ['pending', 'paid', 'delivered'].includes(o.status));

        if (currentFilter === 'pending') {
            filtered = filtered.filter(o => o.payment_details?.status !== 'paid');
        }

        // Sort: newest first
        filtered.sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at));

        if (filtered.length === 0) {
            paymentList.innerHTML = `<div class="empty-state" style="padding:20px;">Aucun paiement trouvé.</div>`;
            return;
        }

        paymentList.innerHTML = filtered.map(o => {
            const status = o.payment_details?.status || 'pending';
            const statusLabel = status === 'paid' ? 'Payé' : (status === 'failed' ? 'Problème' : 'En attente');
            const statusClass = status === 'paid' ? 'pill-green' : (status === 'failed' ? 'pill-red' : 'pill-orange');
            const total = parseFloat(o.total_price || 0);
            const clientName = o.client_details?.name || o.client_details?.email || 'Client';

            return `
                <div class="payment-card ${selectedOrderId === o.id ? 'active' : ''}" onclick="selectPayment(${o.id})">
                    <div class="pay-card-top">
                        <span class="pay-id">Commande #${o.id}</span>
                        <span class="pay-amount">${total.toLocaleString()} DA</span>
                    </div>
                    <div class="pay-client">${clientName}</div>
                    <div class="pay-meta">
                        <span class="pay-delivery">Livraison: 300 DA</span>
                        <span class="pill ${statusClass}">${statusLabel}</span>
                    </div>
                </div>
            `;
        }).join('');
    };

    /* ════════════════════════════════════════════════════════
       4. PAYMENT DETAILS
     ════════════════════════════════════════════════════════ */
    window.selectPayment = function(id) {
        selectedOrderId = id;
        renderPaymentList();
        showDetails(id);
    };

    function showDetails(id) {
        const o = cachedOrders.find(x => x.id === id);
        if (!o) return;

        emptyState.style.display = 'none';
        detailsContent.style.display = 'flex';

        const clientName = o.client_details?.name || o.client_details?.email || 'Client';

        // Header
        document.getElementById('detOrderId').textContent = `Commande #${o.id}`;
        document.getElementById('detClient').textContent = clientName;
        
        const status = o.payment_details?.status || 'pending';
        const statusLabel = status === 'paid' ? 'Payé' : (status === 'failed' ? 'Problème' : 'En attente');
        const statusClass = status === 'paid' ? 'pill-green' : (status === 'failed' ? 'pill-red' : 'pill-orange');
        
        const statusEl = document.getElementById('detStatus');
        statusEl.textContent = statusLabel;
        statusEl.className = `pill ${statusClass}`;

        // Breakdown
        const total = parseFloat(o.total_price || 0);
        const delivery = 300; 
        const base = Math.max(0, total - delivery);
        const comm = base * 0.05;
        const driver = delivery; 

        document.getElementById('detBase').textContent = `${base.toLocaleString()} DA`;
        document.getElementById('detDelivery').textContent = `${delivery.toLocaleString()} DA`;
        document.getElementById('detComm').textContent = `- ${Math.round(comm).toLocaleString()} DA`;
        document.getElementById('detDriver').textContent = `- ${driver.toLocaleString()} DA`;
        document.getElementById('detTotal').textContent = `${total.toLocaleString()} DA`;

        // Action visibility
        const footer = document.querySelector('.details-footer');
        const driverPaid = o.delivery_assignment?.delivery_time !== null;

        if (status === 'paid' && driverPaid) {
            footer.innerHTML = `<div style="width:100%; text-align:center; color:#10b981; font-weight:700;"><i class="fa-solid fa-circle-check"></i> Dossier complet et réglé.</div>`;
        } else {
            footer.innerHTML = `
                <div class="detail-actions" style="display:flex; gap:12px; width:100%;">
                    ${status !== 'paid' ? `
                        <button class="btn-pay" onclick="actionPayment('paid')" style="flex:1; background:#22c55e; color:white; border:none; padding:12px; border-radius:10px; cursor:pointer; font-weight:600;">
                            <i class="fa-solid fa-check"></i> Confirmer Paiement Client
                        </button>
                        <button class="btn-issue" onclick="actionPayment('issue')" style="background:#ef4444; color:white; border:none; padding:12px; border-radius:10px; cursor:pointer; font-weight:600;">
                            Signaler Problème
                        </button>
                    ` : ''}
                    ${status === 'paid' && !driverPaid && o.status === 'delivered' ? `
                        <button class="btn-pay-driver" onclick="actionPayment('pay-driver')" style="width:100%; background:var(--primary); color:white; border:none; padding:12px; border-radius:10px; cursor:pointer; font-weight:600;">
                            <i class="fa-solid fa-money-bill-transfer"></i> Verser gains livreur (300 DA)
                        </button>
                    ` : ''}
                </div>
            `;
        }
    }

    /* ════════════════════════════════════════════════════════
       5. ACTIONS
     ════════════════════════════════════════════════════════ */
    window.actionPayment = async function(action) {
        if (!selectedOrderId) return;
        const o = cachedOrders.find(x => x.id === selectedOrderId);
        if (!o) return;

        if (action === 'pay-driver' && o.payment_details?.status !== 'paid') {
            if (window.showNotification) window.showNotification("Confirmez d'abord le paiement client.", "error");
            return;
        }

        try {
            const res = await fetch(`http://127.0.0.1:8080/api/orders/${selectedOrderId}/pay/`, {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ action: action })
            });

            if (res.ok) {
                const data = await res.json();
                if (window.showNotification) window.showNotification(data.message || "Opération validée !", "success");
                fetchAgentData();
            } else {
                const data = await res.json();
                alert(data.error || 'Erreur lors de la transaction');
            }
        } catch (err) {
            console.error(err);
        }
    };

    window.setFilter = function(f) {
        currentFilter = f;
        renderPaymentList();
    };

    // Initial Load
    fetchAgentData();
    
    // Auto-refresh stats every 15s
    setInterval(fetchAgentData, 15000);
});
