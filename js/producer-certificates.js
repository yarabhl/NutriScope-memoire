/**
 * NutriScope – Producer Certificates Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.type !== 'producer') {
        window.location.href = 'account.html';
        return;
    }

    let selectedRequestId = null;

    // --- DOM Elements ---
    const certList       = document.getElementById('certList');
    const detailsContent = document.getElementById('detailsContent');
    const emptyState     = document.getElementById('emptyState');
    const certGenArea    = document.getElementById('certGenArea');
    const btnSend        = document.getElementById('btnSend');

    // --- Data ---
    function getRequests() { return JSON.parse(localStorage.getItem('certRequests') || '[]'); }
    function saveRequests(r) { localStorage.setItem('certRequests', JSON.stringify(r)); }

    // --- Render List ---
    window.renderCertList = function() {
        const requests = getRequests();
        
        if (requests.length === 0) {
            certList.innerHTML = `<div class="empty-state" style="padding:20px;">Aucune demande reçue.</div>`;
            return;
        }

        certList.innerHTML = requests.map(r => `
            <div class="cert-card ${selectedRequestId === r.id ? 'active' : ''}" onclick="selectRequest('${r.id}')">
                <div class="cert-card-top">
                    <span class="client-name">${r.clientName}</span>
                    <span class="cert-status ${r.status === 'sent' ? 'status-sent' : 'status-pending'}">
                        ${r.status === 'sent' ? 'Envoyé' : 'En attente'}
                    </span>
                </div>
                <div class="prod-name">${r.productName}</div>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:5px;">Demandé le ${new Date(r.date).toLocaleDateString()}</div>
            </div>
        `).join('');
    };

    // --- Select Request ---
    window.selectRequest = function(id) {
        selectedRequestId = id;
        renderCertList();
        showDetails(id);
    };

    function showDetails(id) {
        const requests = getRequests();
        const r = requests.find(x => x.id === id);
        if (!r) return;

        emptyState.style.display = 'none';
        detailsContent.style.display = 'flex';

        // Reset upload area on new selection
        certGenArea.style.display = 'none';
        document.getElementById('uploadPreview').style.display = 'none';
        const fi = document.getElementById('realCertUpload');
        if (fi) fi.value = '';

        document.getElementById('detClient').textContent   = r.clientName;
        document.getElementById('detClient2').textContent  = r.clientName;
        document.getElementById('detProduct').textContent  = `Produit : ${r.productName}`;
        document.getElementById('detOrigin').textContent   = r.origin;
        document.getElementById('detDate').textContent     = new Date(r.date).toLocaleDateString();

        const statusEl = document.getElementById('detStatus');
        statusEl.textContent  = r.status === 'sent' ? 'Certificat Envoyé' : 'En attente';
        statusEl.className    = `cert-status ${r.status === 'sent' ? 'status-sent' : 'status-pending'}`;

        // Always show the upload zone
        certGenArea.style.display = 'block';

        // Button states
        if (r.status === 'sent') {
            btnSend.innerHTML = '<i class="fa-solid fa-check-double"></i> Déjà envoyé';
            btnSend.disabled = true;
        } else {
            btnSend.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer au client';
            btnSend.disabled = true; // enabled once file picked
        }
    }

    // Handle file selection — show filename, enable Send
    window.handleFileSelect = function(input) {
        const file = input.files[0];
        if (!file) return;
        document.getElementById('uploadFileName').textContent = file.name;
        document.getElementById('uploadPreview').style.display = 'flex';
        btnSend.disabled = false;
        window.showNotification('Fichier prêt. Cliquez sur "Envoyer au client".', 'success');
    };

    window.sendCert = function() {
        if (!selectedRequestId) return;
        
        const fileInput = document.getElementById('realCertUpload');
        const file = fileInput.files[0];
        
        if (!file) {
            window.showNotification("Veuillez d'abord uploader le certificat réel (PDF ou Image).", "warning");
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            const fileData = e.target.result;
            const isPdf = file.type === 'application/pdf';

            let requests = getRequests();
            const idx = requests.findIndex(x => x.id === selectedRequestId);
            if (idx === -1) return;

            requests[idx].status = 'sent';
            requests[idx].validatedAt = new Date().toISOString();
            requests[idx].qrCode = `QR-CERT-${selectedRequestId}`;
            requests[idx].producerName = user.name || 'Producteur Local';
            requests[idx].realCertFile = fileData;
            requests[idx].isPdf = isPdf;
            
            saveRequests(requests);
            
            // --- Notify Client ---
            const notifKey = `notifs_${requests[idx].clientEmail}`;
            const notifications = JSON.parse(localStorage.getItem(notifKey) || '[]');
            notifications.push({
                id: 'NOTIF-CERT-' + Date.now(),
                title: 'Certificat Bio disponible !',
                message: `Le certificat réel pour ${requests[idx].productName} est disponible.`,
                time: new Date().toISOString(),
                type: 'cert',
                level: 'success',
                icon: 'fa-certificate',
                read: false,
                certId: requests[idx].id
            });
            localStorage.setItem(notifKey, JSON.stringify(notifications));

            window.showNotification("Certificat réel envoyé au client !", "success");
            renderCertList();
            showDetails(selectedRequestId);
        };
        reader.readAsDataURL(file);
    };

    // Initial Load
    renderCertList();
});
