document.addEventListener('DOMContentLoaded', () => {
    const salesList = document.getElementById('salesList');
    const totalRevenueEl = document.getElementById('totalRevenue');
    const totalProductsSoldEl = document.getElementById('totalProductsSold');
    const pendingOrdersCountEl = document.getElementById('pendingOrdersCount');
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    if (!user || user.type !== 'producer') {
        window.location.href = 'account.html';
        return;
    }

    function renderSales() {
        const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const producerEmail = user.email || user.username;
        
        // Filter products across all orders that belong to this producer
        let producerSales = [];
        let totalRevenue = 0;
        let totalSold = 0;
        let pendingCount = 0;

        allOrders.forEach(order => {
            const myItems = order.items.filter(item => item.producerEmail === producerEmail);
            if (myItems.length > 0) {
                const saleTotal = myItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const itemsCount = myItems.reduce((sum, item) => sum + item.quantity, 0);
                
                producerSales.push({
                    orderId: order.orderId,
                    date: order.date,
                    customerName: order.userName || 'Client Anonyme',
                    items: myItems,
                    total: saleTotal,
                    status: order.status
                });

                totalRevenue += saleTotal;
                totalSold += itemsCount;
                if (order.status === 'pending' || order.status === 'processing') pendingCount++;
            }
        });

        // Update stats
        totalRevenueEl.textContent = totalRevenue.toLocaleString() + ' DZD';
        totalProductsSoldEl.textContent = totalSold;
        pendingOrdersCountEl.textContent = pendingCount;

        if (producerSales.length === 0) {
            const emptyMsg = {
                fr: 'Aucune vente pour le moment. Ne baissez pas les bras !',
                en: 'No sales yet. Keep going!',
                ar: 'لا توجد مبيعات حتى الآن. لا تستسلم!'
            };
            salesList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-face-meh"></i>
                    <p>${emptyMsg[lang] || emptyMsg.fr}</p>
                </div>
            `;
            return;
        }

        // Sort by date (descending)
        producerSales.sort((a, b) => new Date(b.date) - new Date(a.date));

        salesList.innerHTML = producerSales.map(sale => `
            <div class="order-card sales-card" style="animation: fadeInUp 0.5s ease-out forwards;">
                <div class="order-header">
                    <div class="order-info">
                        <span class="customer-tag"><i class="fa-solid fa-user"></i> ${sale.customerName}</span>
                        <span class="order-number">#${sale.orderId}</span>
                    </div>
                    <div class="order-status status-${sale.status}">
                        ${getStatusLabel(sale.status, lang)}
                    </div>
                </div>
                <div class="order-items">
                    ${sale.items.map(item => `
                        <div class="order-item">
                            <span class="item-name">${item.name}</span>
                            <span class="item-qty">x${item.quantity}</span>
                            <span class="item-price">${(item.price * item.quantity).toLocaleString()} DZD</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <span class="order-date">${new Date(sale.date).toLocaleDateString()}</span>
                    <div class="order-total">
                        <span>Total Vente</span>
                        <strong>${sale.total.toLocaleString()} DZD</strong>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function getStatusLabel(status, lang) {
        const labels = {
            fr: {
                pending: 'En attente',
                processing: 'En préparation',
                shipped: 'Expédiée',
                delivered: 'Livrée',
                cancelled: 'Annulée'
            },
            en: {
                pending: 'Pending',
                processing: 'Processing',
                shipped: 'Shipped',
                delivered: 'Delivered',
                cancelled: 'Cancelled'
            }
        };
        return labels[lang][status] || status;
    }

    renderSales();
});
