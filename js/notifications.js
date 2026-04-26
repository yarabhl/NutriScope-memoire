/**
 * NutriScope — Notifications Logic
 * Handles rendering of order status updates and certificate requests.
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;

    const ordersList = document.getElementById('orders-notif-list');
    const certsList = document.getElementById('certs-notif-list');
    const groupTitle = document.querySelector('.notif-group-title');

    // Set title based on role
    const role = (user?.type || localStorage.getItem('role') || 'client').toLowerCase();
    if (groupTitle) {
        if (role === 'producer') {
            groupTitle.innerHTML = `<i class="fa-solid fa-file-invoice-dollar"></i> Commandes reçues`;
        } else {
            groupTitle.innerHTML = `<i class="fa-solid fa-truck-fast"></i> Suivi de livraison à Annaba`;
        }
    }

    /* ════════════════════════════════════════════════════════
       1. ORDER NOTIFICATIONS
    ════════════════════════════════════════════════════════ */
    function renderOrderNotifications() {
        const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const userEmail = user.email || user.username;
        const role = (user.type || localStorage.getItem('role') || 'client').toLowerCase();

        let myNotifications = [];

        if (role === 'producer') {
            // PRODUCER: See orders that contain THEIR products
            allOrders.forEach(o => {
                const myItems = (o.items || []).filter(item => item.producer_email === userEmail || item.seller_name === user.name);
                if (myItems.length > 0) {
                    myNotifications.push({
                        id: o.orderId,
                        type: 'new_order',
                        title: `Nouvelle commande reçue !`,
                        text: `Vous avez reçu une commande pour : ${myItems.map(i => i.name).join(', ')}.`,
                        status: o.status,
                        date: o.date || o.createdAt,
                        icon: 'fa-file-invoice-dollar'
                    });
                }
            });
        } else {
            // CLIENT: See status of THEIR orders
            const myOrders = allOrders.filter(o => o.userId === userEmail);
            myOrders.forEach(o => {
                let statusText = "";
                let statusIcon = "fa-clock";
                
                switch(o.status) {
                    case 'pending': statusText = "Votre commande est en attente de confirmation."; statusIcon = "fa-clock"; break;
                    case 'processing': statusText = "Votre commande est prête ! Elle est en cours de préparation."; statusIcon = "fa-circle-check"; break;
                    case 'shipped': statusText = "Votre colis est arrivé à Annaba. Livraison en cours."; statusIcon = "fa-truck-fast"; break;
                    case 'delivered': statusText = "Livraison terminée à Annaba. Merci !"; statusIcon = "fa-house-chimney-check"; break;
                    case 'cancelled': statusText = "Votre commande a été annulée."; statusIcon = "fa-circle-xmark"; break;
                    default: statusText = "Mise à jour du statut de votre commande.";
                }

                myNotifications.push({
                    id: o.orderId,
                    type: 'order_status',
                    title: `Commande #${o.orderId}`,
                    text: statusText,
                    status: o.status,
                    date: o.date || o.createdAt,
                    icon: statusIcon
                });
            });
        }

        if (myNotifications.length === 0) {
            ordersList.innerHTML = `
                <div class="empty-notif">
                    <i class="fa-solid fa-box-open"></i>
                    <p>Aucune notification pour le moment.</p>
                </div>`;
            return;
        }

        // Sort by date descending
        myNotifications.sort((a, b) => new Date(b.date) - new Date(a.date));

        ordersList.innerHTML = myNotifications.map(n => `
            <div class="notif-card">
                <div class="notif-icon ${n.type === 'new_order' ? 'cert' : 'order'}">
                    <i class="fa-solid ${n.icon}"></i>
                </div>
                <div class="notif-body">
                    <div class="notif-header">
                        <span class="notif-title">${n.title}</span>
                        <span class="notif-time">${getTimeAgo(n.date)}</span>
                    </div>
                    <p class="notif-text">${n.text}</p>
                    <span class="notif-badge status-${n.status}">${n.status.toUpperCase()}</span>
                </div>
            </div>
        `).join('');
    }

    /* ════════════════════════════════════════════════════════
       2. HELPERS
    ════════════════════════════════════════════════════════ */
    function getTimeAgo(dateStr) {
        const date = new Date(dateStr);
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);

        if (diffInSeconds < 60) return "À l'instant";
        if (diffInSeconds < 3600) return `Il y a ${Math.floor(diffInSeconds / 60)} min`;
        if (diffInSeconds < 86400) return `Il y a ${Math.floor(diffInSeconds / 3600)} h`;
        return `Il y a ${Math.floor(diffInSeconds / 86400)} j`;
    }

    // Initialize rendering
    renderOrderNotifications();

    // Re-render if role based navigation is triggered
    if (window.renderRoleBasedNavigation) {
        window.renderRoleBasedNavigation();
    }
});
