/**
 * NutriScope – Payment Agent Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'agent') {
        window.location.href = 'account.html';
        return;
    }

    const lang = localStorage.getItem('preferred-lang') || 'fr';
    const driverEmail = user.email;

    // --- DOM Elements ---
    const listPayments = document.getElementById('listPayments');
    const listHistory = document.getElementById('listHistory');
    const listDistribution = document.getElementById('listDistribution');
    const statReceived = document.getElementById('statReceived');
    const statPaid = document.getElementById('statPaid');
    const statPending = document.getElementById('statPending');

    // --- Helpers ---
    function getOrders() { return JSON.parse(localStorage.getItem('userOrders') || '[]'); }
    function saveOrders(orders) { localStorage.setItem('userOrders', JSON.stringify(orders)); }
    function getHistory() { return JSON.parse(localStorage.getItem('agentHistory') || '[]'); }
    function saveHistory(history) { localStorage.setItem('agentHistory', JSON.stringify(history)); }

    // --- Stats Calculation ---
    function updateStats() {
        const orders = getOrders();
        const history = getHistory();
        const today = new Date().toDateString();

        const receivedToday = history
            .filter(h => new Date(h.date).toDateString() === today && h.type === 'receipt')
            .reduce((sum, h) => sum + h.amount, 0);

        const paidCount = orders.filter(o => o.paymentStatus === 'paid').length;
        const pendingCount = orders.filter(o => o.status === 'delivered' && o.paymentStatus !== 'paid').length;

        if (statReceived) statReceived.textContent = receivedToday + ' DZD';
        if (statPaid) statPaid.textContent = paidCount;
        if (statPending) statPending.textContent = pendingCount;
    }

    // --- Render Payments to Collect ---
    function renderPayments() {
        if (!listPayments) return;
        const orders = getOrders().filter(o => o.status === 'delivered' && o.paymentStatus !== 'paid');

        if (orders.length === 0) {
            listPayments.innerHTML = `<tr><td colspan="5" class="empty-msg" data-i18n="agent-no-payments">Aucun paiement à encaisser.</td></tr>`;
            return;
        }

        listPayments.innerHTML = orders.map(o => `
            <tr>
                <td><strong>${o.orderId}</strong></td>
                <td>${o.clientName || 'Client'}</td>
                <td>${o.total} DZD</td>
                <td><span class="status-pill warning">⏳ À encaisser</span></td>
                <td>
                    <button class="action-btn confirm" onclick="confirmPayment('${o.orderId}')">
                        <i class="fa-solid fa-check"></i> <span data-i18n="agent-btn-confirm">Confirmer</span>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    window.confirmPayment = function(orderId) {
        let orders = getOrders();
        const order = orders.find(o => o.orderId === orderId);
        if (order) {
            order.paymentStatus = 'paid';
            order.paidAt = new Date().toISOString();
            saveOrders(orders);

            // Add to history
            let history = getHistory();
            history.push({
                id: 'TX-' + Date.now(),
                orderId: orderId,
                type: 'receipt',
                amount: parseFloat(order.total),
                date: new Date().toISOString(),
                actor: 'Client'
            });
            saveHistory(history);

            window.showNotification("Paiement confirmé !", "success");
            renderPayments();
            updateStats();
        }
    };

    // --- Render Distribution ---
    function renderDistribution() {
        if (!listDistribution) return;
        const orders = getOrders().filter(o => o.paymentStatus === 'paid' && !o.distributed);

        if (orders.length === 0) {
            listDistribution.innerHTML = `<div class="empty-msg">Toutes les répartitions sont à jour.</div>`;
            return;
        }

        listDistribution.innerHTML = orders.map(o => {
            const total = parseFloat(o.total);
            const driverPart = 500; // Fixed commission for example
            const logisticsPart = total * 0.05; // 5%
            const producerPart = total - driverPart - logisticsPart;

            return `
            <div class="dist-card">
                <div class="dist-header">
                    <strong>Commande ${o.orderId}</strong>
                    <span>Total: ${total} DZD</span>
                </div>
                <table class="dist-table">
                    <tr><td><i class="fa-solid fa-seedling"></i> Producteur</td><td><strong>${producerPart.toFixed(2)} DZD</strong></td></tr>
                    <tr><td><i class="fa-solid fa-truck"></i> Livreur</td><td><strong>${driverPart} DZD</strong></td></tr>
                    <tr><td><i class="fa-solid fa-route"></i> Logistique</td><td><strong>${logisticsPart.toFixed(2)} DZD</strong></td></tr>
                </table>
                <button class="action-btn validate" onclick="validateDistribution('${o.orderId}', ${producerPart}, ${driverPart}, ${logisticsPart})">
                    <i class="fa-solid fa-hand-holding-dollar"></i> Valider distribution
                </button>
            </div>
            `;
        }).join('');
    }

    window.validateDistribution = function(orderId, p, d, l) {
        let orders = getOrders();
        const order = orders.find(o => o.orderId === orderId);
        if (order) {
            order.distributed = true;
            saveOrders(orders);

            let history = getHistory();
            const date = new Date().toISOString();
            history.push(
                { id: 'DIST-P-' + Date.now(), orderId, type: 'distribution', amount: p, actor: 'Producteur', date },
                { id: 'DIST-D-' + Date.now(), orderId, type: 'distribution', amount: d, actor: 'Livreur', date },
                { id: 'DIST-L-' + Date.now(), orderId, type: 'distribution', amount: l, actor: 'Logistique', date }
            );
            saveHistory(history);

            window.showNotification("Distribution validée !", "success");
            renderDistribution();
        }
    };

    // --- Render History ---
    function renderHistory() {
        if (!listHistory) return;
        const history = getHistory().sort((a, b) => new Date(b.date) - new Date(a.date));

        if (history.length === 0) {
            listHistory.innerHTML = `<tr><td colspan="5" class="empty-msg" data-i18n="agent-no-history">Aucune transaction enregistrée.</td></tr>`;
            return;
        }

        listHistory.innerHTML = history.map(h => `
            <tr>
                <td>${new Date(h.date).toLocaleDateString()}</td>
                <td><small>${h.id}</small></td>
                <td>${h.type === 'receipt' ? '💰 Encaissement' : '💸 Distribution'}</td>
                <td><strong>${h.actor}</strong></td>
                <td class="${h.type === 'receipt' ? 'txt-green' : 'txt-red'}">
                    ${h.type === 'receipt' ? '+' : '-'}${h.amount.toFixed(2)} DZD
                </td>
            </tr>
        `).join('');
    }

    // --- Init ---
    updateStats();
    renderPayments();
    renderDistribution();
    renderHistory();
});
