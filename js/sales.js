/**
 * NutriScope — Producer Sales Management Logic (v5)
 * Database-connected to PostgreSQL.
 */

document.addEventListener('DOMContentLoaded', () => {
    const salesList = document.getElementById('salesList');
    const totalRevenueEl = document.getElementById('totalRevenue');
    const totalProductsSoldEl = document.getElementById('totalProductsSold');
    const pendingOrdersCountEl = document.getElementById('pendingOrdersCount');
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    if (!user || user.type !== 'producer' || !token) {
        window.location.href = 'account.html';
        return;
    }

    async function fetchSales() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) throw new Error('Erreur de chargement des ventes');
            const allOrders = await res.json();
            renderSales(allOrders);
        } catch (err) {
            console.error(err);
        }
    }

    function renderSales(allOrders) {
        const producerEmail = user.email;
        
        let producerSales = [];
        let totalRevenue = 0;
        let totalSold = 0;
        let pendingCount = 0;

        allOrders.forEach(order => {
            // Filter products across all orders that belong to this producer
            const myItems = order.items.filter(item => 
                item.product_details?.producer_details?.email === producerEmail ||
                item.product_details?.producer == user.id
            );

            if (myItems.length > 0) {
                const saleTotal = myItems.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
                const itemsCount = myItems.reduce((sum, item) => sum + item.quantity, 0);
                
                producerSales.push({
                    orderId: order.id,
                    date: order.created_at || new Date().toISOString(),
                    customerName: order.client_details?.name || order.client_details?.email || 'Client Anonyme',
                    items: myItems,
                    total: saleTotal,
                    status: order.status
                });

                totalRevenue += saleTotal;
                totalSold += itemsCount;
                if (order.status === 'pending' || order.status === 'paid' || order.status === 'warehouse') {
                    pendingCount++;
                }
            }
        });

        // Update stats
        totalRevenueEl.textContent = totalRevenue.toLocaleString() + ' DA';
        totalProductsSoldEl.textContent = totalSold;
        pendingOrdersCountEl.textContent = pendingCount;

        if (producerSales.length === 0) {
            const emptyMsg = {
                fr: 'Aucune vente pour le moment. Ne baissez pas les bras !',
                en: 'No sales yet. Keep going!',
                ar: 'لا توجد مبيعات حتى الآن. لا تستسلم!'
            };
            salesList.innerHTML = `
                <div class="empty-state" style="text-align:center; padding:40px; color:#aaa;">
                    <i class="fa-solid fa-face-meh" style="font-size:3rem; display:block; margin-bottom:15px;"></i>
                    <p>${emptyMsg[lang] || emptyMsg.fr}</p>
                </div>
            `;
            return;
        }

        // Sort by date (descending)
        producerSales.sort((a, b) => new Date(b.date) - new Date(a.date));

        salesList.innerHTML = producerSales.map(sale => `
            <div class="order-card sales-card" style="animation: fadeInUp 0.5s ease-out forwards; background:white; padding:20px; border-radius:18px; margin-bottom:15px; border:1px solid #f1f5f9; box-shadow:0 4px 10px rgba(0,0,0,0.02);">
                <div class="order-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f1f5f9; padding-bottom:12px; margin-bottom:12px;">
                    <div class="order-info">
                        <span class="customer-tag" style="font-weight:700; color:var(--p-text);"><i class="fa-solid fa-user" style="color:var(--p-success); margin-right:5px;"></i> ${sale.customerName}</span>
                        <span class="order-number" style="background:#eef2ff; color:var(--p-primary); font-size:0.75rem; padding:3px 8px; border-radius:6px; font-weight:700; margin-left:8px;">#${sale.orderId}</span>
                    </div>
                    <div class="order-status status-${sale.status}">
                        <span class="pill-modern" style="font-size:0.75rem; font-weight:700;">${getStatusLabel(sale.status, lang)}</span>
                    </div>
                </div>
                <div class="order-items" style="margin-bottom:12px;">
                    ${sale.items.map(item => {
                        const name = item.product_details?.name_fr || item.product_details?.name_en || 'Produit';
                        return `
                            <div class="order-item" style="display:flex; justify-content:space-between; font-size:0.88rem; padding:4px 0; color:#475569;">
                                <span class="item-name">${name}</span>
                                <span class="item-qty" style="color:#94a3b8; font-weight:600;">x${item.quantity}</span>
                                <span class="item-price" style="font-weight:700;">${(parseFloat(item.price) * item.quantity).toLocaleString()} DA</span>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="order-footer" style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #f1f5f9; padding-top:12px; font-size:0.85rem;">
                    <span class="order-date" style="color:#94a3b8;"><i class="fa-regular fa-calendar" style="margin-right:4px;"></i> ${new Date(sale.date).toLocaleDateString('fr-FR')}</span>
                    <div class="order-total" style="text-align:right;">
                        <span style="color:#64748b; font-size:0.78rem; display:block;">Total Vente</span>
                        <strong style="color:var(--p-success); font-size:1.05rem; font-weight:900;">${sale.total.toLocaleString()} DA</strong>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function getStatusLabel(status, lang) {
        const labels = {
            fr: {
                pending: 'Confirmée',
                paid: 'Payée (À préparer)',
                warehouse: 'Prête',
                logistics: 'En transit',
                delivery: 'En livraison',
                delivered: 'Livrée',
                cancelled: 'Annulée'
            },
            en: {
                pending: 'Confirmed',
                paid: 'Paid (To prepare)',
                warehouse: 'Ready',
                logistics: 'In transit',
                delivery: 'Out for delivery',
                delivered: 'Delivered',
                cancelled: 'Cancelled'
            }
        };
        const langGroup = labels[lang] || labels.fr;
        return langGroup[status] || status;
    }

    fetchSales();
    setInterval(fetchSales, 10000); // Refresh every 10s
});
