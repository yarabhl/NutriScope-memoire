/**
 * NutriScope – Financial Agent Logic (v2)
 * Implementation of 3-bloc layout and refined financial workflow.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'agent') {
        window.location.href = 'account.html';
        return;
    }

    // State
    let selectedOrderId = null;
    let currentFilter = 'all';

    // UI Elements
    const paymentList = document.getElementById('paymentList');
    const detailsContent = document.getElementById('detailsContent');
    const emptyState = document.getElementById('emptyState');
    const agentNameEl = document.getElementById('agentName');
    if (agentNameEl) agentNameEl.textContent = user.name || user.email;

    // --- Data Helpers ---
    function getOrders() { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    function saveOrders(o) { localStorage.setItem('userOrders', JSON.stringify(o)); }
    function getHistory() { return JSON.parse(localStorage.getItem('agentHistory') || '[]'); }
    function saveHistory(h) { localStorage.setItem('agentHistory', JSON.stringify(h)); }

    /* ════════════════════════════════════════════════════════
       1. STATS CALCULATION
    ════════════════════════════════════════════════════════ */

    function updateKPIs() {
        const orders = getOrders();
        const now = new Date();
        const startOfDay = new Date(now.setHours(0,0,0,0));
        const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

        let totalDay = 0;
        let totalWeek = 0;
        let totalComm = 0;
        let toPayDrivers = 0;
        let count = 0;

        orders.forEach(o => {
            if (o.paymentStatus === 'paid') {
                const total = parseFloat(o.total || 0);
                const date = new Date(o.paidAt || o.updatedAt || o.createdAt);
                
                if (date >= startOfDay) totalDay += total;
                if (date >= startOfWeek) totalWeek += total;
                
                // Commission (5% of total minus delivery)
                const delivery = 300; // Assuming 300 DA delivery fee
                const base = Math.max(0, total - delivery);
                totalComm += base * 0.05;
                
                if (!o.driverPaid) toPayDrivers += delivery;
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
       2. PAYMENT LIST
    ════════════════════════════════════════════════════════ */

    window.renderPaymentList = function() {
        const orders = getOrders();
        let filtered = orders.filter(o => o.status === 'delivered' || o.status === 'shipped');

        if (currentFilter === 'pending') {
            filtered = filtered.filter(o => o.paymentStatus !== 'paid');
        }

        // Sort: newest first
        filtered.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));

        if (filtered.length === 0) {
            paymentList.innerHTML = `<div class="empty-state" style="padding:20px;">Aucun paiement trouvé.</div>`;
            return;
        }

        paymentList.innerHTML = filtered.map(o => {
            const status = o.paymentStatus || 'pending';
            const statusLabel = status === 'paid' ? 'Payé' : (status === 'issue' ? 'Problème' : 'En attente');
            const statusClass = status === 'paid' ? 'pill-green' : (status === 'issue' ? 'pill-red' : 'pill-orange');
            const total = parseFloat(o.total || 0);

            return `
                <div class="payment-card ${selectedOrderId === o.orderId ? 'active' : ''}" onclick="selectPayment('${o.orderId}')">
                    <div class="pay-card-top">
                        <span class="pay-id">Commande #${o.orderId.slice(-4)}</span>
                        <span class="pay-amount">${total.toLocaleString()} DA</span>
                    </div>
                    <div class="pay-client">${o.userName || 'Client'}</div>
                    <div class="pay-meta">
                        <span class="pay-delivery">Livraison: 300 DA</span>
                        <span class="pill ${statusClass}">${statusLabel}</span>
                    </div>
                </div>
            `;
        }).join('');
    };

    /* ════════════════════════════════════════════════════════
       3. PAYMENT DETAILS
    ════════════════════════════════════════════════════════ */

    window.selectPayment = function(id) {
        selectedOrderId = id;
        renderPaymentList();
        showDetails(id);
    };

    function showDetails(id) {
        const orders = getOrders();
        const o = orders.find(x => x.orderId === id);
        if (!o) return;

        emptyState.style.display = 'none';
        detailsContent.style.display = 'flex';

        // Header
        document.getElementById('detOrderId').textContent = `Commande #${o.orderId.slice(-4)}`;
        document.getElementById('detClient').textContent = o.userName || 'Client';
        
        const status = o.paymentStatus || 'pending';
        const statusLabel = status === 'paid' ? 'Payé' : (status === 'issue' ? 'Problème' : 'En attente');
        const statusClass = status === 'paid' ? 'pill-green' : (status === 'issue' ? 'pill-red' : 'pill-orange');
        
        const statusEl = document.getElementById('detStatus');
        statusEl.textContent = statusLabel;
        statusEl.className = `pill ${statusClass}`;

        // Breakdown
        const total = parseFloat(o.total || 0);
        const delivery = 300; 
        const base = Math.max(0, total - delivery);
        const comm = base * 0.05;
        const driver = delivery; // Driver gets full delivery fee in this model

        document.getElementById('detBase').textContent = `${base.toLocaleString()} DA`;
        document.getElementById('detDelivery').textContent = `${delivery.toLocaleString()} DA`;
        document.getElementById('detComm').textContent = `- ${Math.round(comm).toLocaleString()} DA`;
        document.getElementById('detDriver').textContent = `- ${driver.toLocaleString()} DA`;
        document.getElementById('detTotal').textContent = `${total.toLocaleString()} DA`;

        // Action visibility
        const footer = document.querySelector('.details-footer');
        if (o.paymentStatus === 'paid' && o.driverPaid) {
            footer.innerHTML = `<div style="width:100%; text-align:center; color:#10b981; font-weight:700;"><i class="fa-solid fa-circle-check"></i> Dossier complet et réglé.</div>`;
        } else {
            // Restore buttons if needed (logic handled by specific clicks anyway)
        }
    }

    /* ════════════════════════════════════════════════════════
       4. ACTIONS
    ════════════════════════════════════════════════════════ */

    window.actionPayment = function(action) {
        if (!selectedOrderId) return;
        let orders = getOrders();
        const idx = orders.findIndex(x => x.orderId === selectedOrderId);
        if (idx === -1) return;

        const o = orders[idx];

        if (action === 'paid') {
            o.paymentStatus = 'paid';
            o.paidAt = new Date().toISOString();
            if (window.showNotification) window.showNotification("Paiement confirmé !", "success");
        } else if (action === 'issue') {
            o.paymentStatus = 'issue';
            if (window.showNotification) window.showNotification("Problème signalé.", "warning");
        } else if (action === 'pay-driver') {
            if (o.paymentStatus !== 'paid') {
                if (window.showNotification) window.showNotification("Confirmez d'abord le paiement client.", "error");
                return;
            }
            o.driverPaid = true;
            if (window.showNotification) window.showNotification("Livreur payé !", "info");
        }

        saveOrders(orders);
        updateKPIs();
        renderPaymentList();
        showDetails(selectedOrderId);
    };

    window.setFilter = function(f) {
        currentFilter = f;
        renderPaymentList();
    };

    // Initial Load
    updateKPIs();
    renderPaymentList();
    
    // Auto-refresh stats
    setInterval(updateKPIs, 30000);
});
