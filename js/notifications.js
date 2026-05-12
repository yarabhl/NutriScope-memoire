/**
 * NutriScope — Notifications Logic (Modern Version)
 * Handles real-time simulation, read/unread states, and filtering.
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;

    const notifList = document.getElementById('notifications-list');
    const tabsContainer = document.getElementById('notif-tabs');
    const pageTitle = document.getElementById('notif-page-title');
    const pageDesc = document.getElementById('notif-page-desc');
    const markAllBtn = document.getElementById('mark-all-read');
    
    const role = (user.type || localStorage.getItem('role') || 'client').toLowerCase();
    let currentFilter = 'all';

    /* ════════════════════════════════════════════════════════
       0. UI INITIALIZATION (ROLE-BASED)
    ════════════════════════════════════════════════════════ */
    
    function initUI() {
        if (role === 'producer') {
            pageTitle.textContent = "Centre de Notifications Vendeur";
            pageDesc.textContent = "Gérez vos ventes, suivez vos stocks et restez informé des mises à jour système.";
            
            tabsContainer.innerHTML = `
                <button class="notif-tab active" data-filter="all">Tout</button>
                <button class="notif-tab" data-filter="sale">Ventes</button>
                <button class="notif-tab" data-filter="stock">Stock</button>
                <button class="notif-tab" data-filter="system">Système</button>
            `;
        } else {
            pageTitle.textContent = "Mes Notifications";
            pageDesc.textContent = "Suivez vos commandes et recevez nos dernières alertes.";
            
            tabsContainer.innerHTML = `
                <button class="notif-tab active" data-filter="all">Tout</button>
                <button class="notif-tab" data-filter="order">Commandes</button>
                <button class="notif-tab" data-filter="cert">Certificats</button>
                <button class="notif-tab" data-filter="alert">Alertes</button>
            `;
        }

        // Re-bind click events for dynamic tabs
        const filterBtns = document.querySelectorAll('.notif-tab');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-filter');
                renderNotifications();
            });
        });
    }

    initUI();

    /* ════════════════════════════════════════════════════════
       1. DATA MANAGEMENT
    ════════════════════════════════════════════════════════ */
    
    function getNotifications() {
        const stored = localStorage.getItem(`notifs_${user.email || user.username}`);
        if (!stored) {
            return generateInitialNotifications();
        }
        return JSON.parse(stored);
    }

    function saveNotifications(notifs) {
        localStorage.setItem(`notifs_${user.email || user.username}`, JSON.stringify(notifs));
        renderNotifications();
    }

    /**
     * Synchronize with userOrders to create initial notifications
     */
    function generateInitialNotifications() {
        const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const userEmail = user.email || user.username;
        let initialNotifs = [];

        if (role === 'producer') {
            // PRODUCER LOGIC: Filter orders that contain my products
            allOrders.forEach(o => {
                const myItems = o.items ? o.items.filter(item => item.producerEmail === userEmail) : [];
                if (myItems.length > 0) {
                    initialNotifs.push({
                        id: `notif_sale_${o.orderId}`,
                        orderId: o.orderId,
                        title: `Nouvelle vente #${o.orderId}`,
                        message: `Vous avez vendu ${myItems.length} produit(s) à ${o.userName || 'un client'}.`,
                        time: o.date || new Date().toISOString(),
                        type: 'sale',
                        level: 'success',
                        icon: 'fa-cart-shopping',
                        read: true
                    });
                }
            });

            // Add some mock Stock & System notifications for producers
            initialNotifs.push({
                id: 'prod_stock_1',
                title: 'Alerte Stock Faible',
                message: 'Votre produit "Huile d\'olive Extra Vierge" n\'a plus que 3 unités en stock.',
                time: new Date(Date.now() - 3600000).toISOString(),
                type: 'stock',
                level: 'warning',
                icon: 'fa-boxes-stacked',
                read: false
            });

            initialNotifs.push({
                id: 'prod_sys_1',
                title: 'Paiement Processé',
                message: 'Votre reversement de 12,500 DZD a été validé et envoyé.',
                time: new Date(Date.now() - 86400000).toISOString(),
                type: 'system',
                level: 'info',
                icon: 'fa-money-bill-transfer',
                read: true
            });
        } else {
            // CLIENT LOGIC: Original logic
            const myOrders = allOrders.filter(o => o.userId === userEmail);
            
            myOrders.forEach(o => {
                let type = 'order';
                let level = 'info';
                let msg = "";
                let icon = "fa-box";

                switch(o.status) {
                    case 'pending': msg = "Votre commande est en attente de confirmation."; icon = "fa-clock"; level = "info"; break;
                    case 'processing': msg = "Votre commande est prête ! Elle est en cours de préparation."; icon = "fa-box-open"; level = "info"; break;
                    case 'shipped': msg = "Votre colis est arrivé à Annaba. Livraison en cours."; icon = "fa-truck-fast"; level = "warning"; break;
                    case 'delivered': msg = "Livraison terminée à Annaba. Merci !"; icon = "fa-circle-check"; level = "success"; break;
                    case 'cancelled': msg = "Votre commande a été annulée."; icon = "fa-circle-xmark"; level = "danger"; break;
                }

                initialNotifs.push({
                    id: `notif_${o.orderId}_${o.status}`,
                    orderId: o.orderId,
                    title: `Commande #${o.orderId}`,
                    message: msg,
                    time: o.date || o.createdAt || new Date().toISOString(),
                    type: type,
                    level: level,
                    icon: icon,
                    read: true
                });
            });

            initialNotifs.push({
                id: 'alert_stock_1',
                title: 'Problème de stock',
                message: 'Un article de votre commande #NS-8822 est en rupture. Nous vous contacterons.',
                time: new Date(Date.now() - 86400000).toISOString(),
                type: 'alert',
                level: 'warning',
                icon: 'fa-triangle-exclamation',
                read: false
            });
        }

        localStorage.setItem(`notifs_${user.email || user.username}`, JSON.stringify(initialNotifs));
        return initialNotifs;
    }

    /* ════════════════════════════════════════════════════════
       2. RENDERING
    ════════════════════════════════════════════════════════ */

    function renderNotifications() {
        const notifs = getNotifications();
        let filtered = notifs;

        if (currentFilter !== 'all') {
            filtered = notifs.filter(n => n.type === currentFilter);
        }

        // Sort: Unread first, then by date desc
        filtered.sort((a, b) => {
            if (a.read !== b.read) return a.read ? 1 : -1;
            return new Date(b.time) - new Date(a.time);
        });

        if (filtered.length === 0) {
            notifList.innerHTML = `
                <div class="empty-notif">
                    <i class="fa-solid fa-bell-slash"></i>
                    <p>Aucune notification ${currentFilter !== 'all' ? 'dans cette catégorie' : 'pour le moment'}.</p>
                </div>`;
            return;
        }

        notifList.innerHTML = filtered.map(n => {
            let actionBtn = '';
            if (n.orderId) {
                if (role === 'producer') {
                    actionBtn = `
                        <button class="btn-view-order" onclick="window.location.href='sales.html'">
                            <i class="fa-solid fa-receipt"></i> Voir la vente
                        </button>`;
                } else {
                    actionBtn = `
                        <button class="btn-view-order" onclick="window.location.href='tracking.html?id=${n.orderId}'">
                            <i class="fa-solid fa-location-dot"></i> Suivre la commande
                        </button>`;
                }
            } else if (n.type === 'stock') {
                actionBtn = `
                    <button class="btn-view-order" onclick="window.location.href='my-products.html'">
                        <i class="fa-solid fa-box"></i> Gérer mes produits
                    </button>`;
            } else if (n.type === 'cert') {
                actionBtn = `
                    <button class="btn-view-order" onclick="viewCertificate('${n.certId}')" style="background:#10b981;">
                        <i class="fa-solid fa-certificate"></i> Voir Certificat
                    </button>`;
            }

            return `
                <div class="notif-card ${n.read ? '' : 'unread'}" data-id="${n.id}">
                    ${n.read ? '' : '<div class="unread-dot"></div>'}
                    <div class="notif-icon-wrapper notif-${n.level}">
                        <i class="fa-solid ${n.icon}"></i>
                    </div>
                    <div class="notif-content">
                        <div class="notif-top">
                            <span class="notif-title">${n.title}</span>
                            <span class="notif-time">${getTimeAgo(n.time)}</span>
                        </div>
                        <p class="notif-msg">${n.message}</p>
                        ${actionBtn}
                    </div>
                    <div class="notif-actions">
                        ${n.read ? '' : `
                            <button class="action-btn mark-read" title="Marquer comme lu" onclick="markAsRead('${n.id}')">
                                <i class="fa-solid fa-check"></i>
                            </button>
                        `}
                        <button class="action-btn delete" title="Supprimer" onclick="deleteNotif('${n.id}')">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    /* ════════════════════════════════════════════════════════
       3. ACTIONS
    ════════════════════════════════════════════════════════ */

    window.markAsRead = (id) => {
        const notifs = getNotifications();
        const n = notifs.find(notif => notif.id === id);
        if (n) {
            n.read = true;
            saveNotifications(notifs);
        }
    };

    window.deleteNotif = (id) => {
        const notifs = getNotifications();
        const index = notifs.findIndex(n => n.id === id);
        if (index > -1) {
            // Find the element for animation
            const el = document.querySelector(`.notif-card[data-id="${id}"]`);
            if (el) {
                el.style.transform = "translateX(50px)";
                el.style.opacity = "0";
                setTimeout(() => {
                    const updated = notifs.filter(n => n.id !== id);
                    saveNotifications(updated);
                }, 300);
            } else {
                const updated = notifs.filter(n => n.id !== id);
                saveNotifications(updated);
            }
        }
    };

    markAllBtn.addEventListener('click', () => {
        const notifs = getNotifications();
        notifs.forEach(n => n.read = true);
        saveNotifications(notifs);
        showToast("Succès", "Toutes les notifications sont lues.");
    });

    // Remove old event binding since it's now in initUI()

    /* ════════════════════════════════════════════════════════
       4. REAL-TIME SIMULATION
    ════════════════════════════════════════════════════════ */

    function showToast(title, msg) {
        const toast = document.getElementById('notif-toast');
        document.getElementById('toast-title').textContent = title;
        document.getElementById('toast-msg').textContent = msg;
        
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }

    function simulateIncoming() {
        setTimeout(() => {
            let newNotif;
            if (role === 'producer') {
                newNotif = {
                    id: 'notif_sim_' + Date.now(),
                    title: 'Vente Éclair !',
                    message: 'Un client vient d\'acheter 5kg de "Dattes Deglet Nour". Félicitations !',
                    time: new Date().toISOString(),
                    type: 'sale',
                    level: 'success',
                    icon: 'fa-bolt',
                    read: false
                };
            } else {
                newNotif = {
                    id: 'notif_sim_' + Date.now(),
                    title: 'Retard de livraison',
                    message: 'Votre commande #NS-9912 subit un léger retard dû au trafic à Annaba. Arrivée prévue dans 30 min.',
                    time: new Date().toISOString(),
                    type: 'alert',
                    level: 'danger',
                    icon: 'fa-truck-ramp-box',
                    read: false
                };
            }

            const notifs = getNotifications();
            notifs.unshift(newNotif);
            saveNotifications(notifs);
            showToast(newNotif.title, newNotif.message);
        }, 8000);
    }

    /* ════════════════════════════════════════════════════════
       5. HELPERS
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

    // Init
    renderNotifications();
    simulateIncoming();

    // --- Certificate Modal Functions ---
    window.viewCertificate = function(certId) {
        const certs = JSON.parse(localStorage.getItem('certRequests') || '[]');
        const cert  = certs.find(c => c.id === certId);

        const display = document.getElementById('realCertDisplay');

        if (!cert || !cert.realCertFile) {
            display.innerHTML = '<p style="color:#94a3b8; font-size:0.85rem; padding:20px;">Aucun fichier joint par le producteur.</p>';
        } else if (cert.isPdf) {
            display.innerHTML = `
                <div style="padding:20px; display:flex; align-items:center; gap:14px; width:100%; box-sizing:border-box;">
                    <i class="fa-solid fa-file-pdf" style="color:#ef4444; font-size:2.5rem; flex-shrink:0;"></i>
                    <div style="text-align:left;">
                        <p style="margin:0; font-weight:800; color:#1e293b;">Document PDF</p>
                        <p style="margin:4px 0 0; font-size:0.78rem; color:#64748b;">Certif. délivré par ${cert.producerName || 'le producteur'}</p>
                    </div>
                </div>`;
            // Store for download
            window._currentCertData = { data: cert.realCertFile, name: `certificat_${cert.productName}.pdf` };
        } else {
            display.innerHTML = `<img src="${cert.realCertFile}" style="width:100%; display:block; border-radius:12px;">`;
            window._currentCertData = { data: cert.realCertFile, name: `certificat_${cert.productName}.jpg`, isImg: true };
        }

        document.getElementById('certModal').style.display = 'flex';
    };

    window.downloadCert = function() {
        const d = window._currentCertData;
        if (!d) return;
        const a = document.createElement('a');
        a.href = d.data;
        a.download = d.name;
        a.click();
    };

    window.closeCertModal = function() {
        document.getElementById('certModal').style.display = 'none';
    };
});
