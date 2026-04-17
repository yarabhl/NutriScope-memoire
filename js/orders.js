document.addEventListener('DOMContentLoaded', () => {
    const ordersList = document.getElementById('ordersList');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const lang = localStorage.getItem('preferred-lang') || 'fr';

    if (!user) {
        window.location.href = 'account.html';
        return;
    }

    function renderOrders() {
        const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        // Filter orders for the current user
        const userOrders = allOrders.filter(order => order.userId === (user.email || user.username));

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

        ordersList.innerHTML = userOrders.map(order => `
            <div class="order-card" style="animation: fadeInUp 0.5s ease-out forwards;">
                <div class="order-header">
                    <div class="order-info">
                        <span class="order-number">#${order.orderId}</span>
                        <span class="order-date">${new Date(order.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div class="header-actions">
                        <div class="order-status status-${order.status}">
                            ${getStatusLabel(order.status, lang)}
                        </div>
                        <button class="delete-order-btn" onclick="cancelOrder('${order.orderId}')" title="${lang === 'ar' ? 'حذف' : 'Supprimer'}">
                            &times;
                        </button>
                    </div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span class="item-name">${item.name}</span>
                            <span class="item-qty">x${item.quantity}</span>
                            <span class="item-price">${(item.price * item.quantity).toLocaleString()} DZD</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <div class="order-total">
                        <span>Total</span>
                        <strong>${order.total.toLocaleString()} DZD</strong>
                    </div>
                    ${order.status === 'pending' ? `
                        <div class="order-actions">
                            <button class="btn-track" onclick="window.location.href='tracking.html?id=${order.orderId}'">
                                <i class="fa-solid fa-truck-fast"></i> ${lang === 'en' ? 'Track Order' : 'Suivre la livraison'}
                            </button>
                            <button class="btn-cancel" onclick="cancelOrder('${order.orderId}')">
                                <i class="fa-solid fa-ban"></i> ${lang === 'en' ? 'Cancel' : 'Annuler'}
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    let deletedOrderBackup = null;

    window.cancelOrder = function (orderId) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const confirmMsg = lang === 'ar' ? 'هل تريد حذف هذا الطلب؟' : 'Voulez-vous supprimer cette commande ?';
        if (confirm(confirmMsg)) {
            const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            const index = allOrders.findIndex(o => o.orderId === orderId);
            
            if (index !== -1) {
                // Save backup for "Undo"
                deletedOrderBackup = { ...allOrders[index] };
                
                // Animate and Remove
                const targetCard = Array.from(document.querySelectorAll('.order-card')).find(c => c.textContent.includes('#' + orderId));
                if (targetCard) {
                    targetCard.style.transition = 'all 0.5s ease';
                    targetCard.style.opacity = '0';
                    targetCard.style.transform = 'scale(0.9) translateY(20px)';
                    setTimeout(() => {
                        allOrders.splice(index, 1);
                        localStorage.setItem('userOrders', JSON.stringify(allOrders));
                        renderOrders();
                        showUndoNotification(lang);
                    }, 500);
                }
            }
        }
    };

    function showUndoNotification(lang) {
        const msg = lang === 'ar' ? 'تم حذف الطلب' : 'Commande supprimée';
        const undoLabel = lang === 'ar' ? 'رجوع' : 'Restaurer';
        
        const toast = document.createElement('div');
        toast.className = 'toast-notification undo-toast';
        toast.innerHTML = `
            <span>${msg}</span>
            <button onclick="restoreDeletedOrder()">${undoLabel}</button>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 5000);
    }

    window.restoreDeletedOrder = function() {
        if (deletedOrderBackup) {
            const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            allOrders.push(deletedOrderBackup);
            localStorage.setItem('userOrders', JSON.stringify(allOrders));
            deletedOrderBackup = null;
            
            // Remove the toast immediately
            const toast = document.querySelector('.undo-toast');
            if (toast) toast.remove();
            
            renderOrders();
            const lang = localStorage.getItem('preferred-lang') || 'fr';
            if (window.showNotification) {
                window.showNotification(lang === 'ar' ? 'تمت استعادة الطلب' : 'Commande restaurée !');
            }
        }
    };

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

    renderOrders();
});
