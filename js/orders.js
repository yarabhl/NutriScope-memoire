document.addEventListener('DOMContentLoaded', () => {
    const ordersList = document.getElementById('ordersList');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const token = localStorage.getItem('accessToken');
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    if (!user || !token) {
        window.location.href = 'account.html';
        return;
    }

    async function fetchOrders() {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) throw new Error('Erreur de chargement');
            return await res.json();
        } catch (err) {
            console.error(err);
            ordersList.innerHTML = `<div class="error-state" style="text-align:center; padding: 40px; color: var(--red); font-weight: 500;">
                <i class="fa-solid fa-circle-exclamation"></i> Une erreur est survenue lors de la récupération de vos commandes.
            </div>`;
            return [];
        }
    }

    async function renderOrders() {
        ordersList.innerHTML = `
            <div class="loading-placeholder">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <p>${lang === 'en' ? 'Loading your orders...' : 'Chargement de vos commandes...'}</p>
            </div>
        `;

        const userOrders = await fetchOrders();

        if (userOrders.length === 0) {
            ordersList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-box-open"></i>
                    <p>${lang === 'en' ? 'You have no orders yet.' : 'Vous n\'avez pas encore de commandes.'}</p>
                    <a href="shop.html" class="btn-shop">${lang === 'en' ? 'Start Shopping' : 'Commencer mes achats'}</a>
                </div>
            `;
            return;
        }

        ordersList.innerHTML = userOrders.map(order => {
            const orderTotal = parseFloat(order.total_price);
            const orderDate = new Date(order.created_at);
            const statusLabel = getStatusLabel(order.status, lang);
            
            return `
            <div class="order-card" style="animation: fadeInUp 0.5s ease-out forwards;">
                <div class="order-header">
                    <div class="order-info">
                        <span class="order-number">#${order.id}</span>
                        <span class="order-date">${orderDate.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div class="header-actions">
                        <div class="order-status status-${order.status}">
                            ${statusLabel}
                        </div>
                        ${order.status === 'pending' ? `
                            <button class="delete-order-btn" onclick="cancelOrder('${order.id}')" title="${lang === 'ar' ? 'حذف' : 'Supprimer'}">
                                &times;
                            </button>
                        ` : ''}
                    </div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span class="item-name">${item.product_details?.name_fr || 'Produit'}</span>
                            <span class="item-qty">x${item.quantity}</span>
                            <span class="item-price">${(parseFloat(item.price) * item.quantity).toLocaleString()} DZD</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <div class="order-total">
                        <span>Total</span>
                        <strong>${orderTotal.toLocaleString()} DZD</strong>
                    </div>
                    ${order.status === 'pending' ? `
                        <div class="order-actions">
                            <button class="btn-cancel" onclick="cancelOrder('${order.id}')" style="background: var(--red); color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer;">
                                <i class="fa-solid fa-ban"></i> ${lang === 'en' ? 'Cancel' : 'Annuler'}
                            </button>
                        </div>
                    ` : `
                        <div class="order-actions">
                            <button class="btn-track" onclick="window.location.href='tracking.html?id=${order.id}'">
                                <i class="fa-solid fa-truck-fast"></i> ${lang === 'en' ? 'Track Order' : 'Suivre la livraison'}
                            </button>
                        </div>
                    `}
                </div>
            </div>
        `;
        }).join('');
    }

    window.cancelOrder = async function (orderId) {
        const confirmMsg = lang === 'en' ? 'Do you want to cancel this order?' : 'Voulez-vous annuler cette commande ?';
        if (confirm(confirmMsg)) {
            try {
                const res = await fetch(`http://127.0.0.1:8080/api/orders/${orderId}/status/`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': 'Bearer ' + token,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ status: 'cancelled' })
                });

                if (res.ok) {
                    if (window.showNotification) {
                        window.showNotification(lang === 'en' ? 'Order cancelled successfully!' : 'Commande annulée avec succès !', 'success');
                    }
                    renderOrders();
                } else {
                    const data = await res.json();
                    alert(data.error || 'Erreur lors de l\'annulation');
                }
            } catch (err) {
                console.error(err);
                alert('Erreur réseau');
            }
        }
    };

    function getStatusLabel(status, lang) {
        const labels = {
            fr: {
                pending: 'En attente',
                paid: 'Payée',
                failed_payment: 'Paiement échoué',
                warehouse: 'Préparée',
                logistics: 'Transit Hub',
                delivery: 'En livraison',
                delivered: 'Livrée',
                cancelled: 'Annulée'
            },
            en: {
                pending: 'Pending',
                paid: 'Paid',
                failed_payment: 'Payment Failed',
                warehouse: 'Prepared',
                logistics: 'Transit Hub',
                delivery: 'Out for Delivery',
                delivered: 'Delivered',
                cancelled: 'Cancelled'
            }
        };
        return labels[lang][status] || status;
    }

    renderOrders();
});
