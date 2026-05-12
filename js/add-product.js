document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addProductForm');
    const imageInput = document.getElementById('imageInput');
    const dropZone = document.getElementById('dropZone');
    const uploadContent = document.getElementById('uploadContent');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const previewBtn = document.getElementById('previewBtn');
    const previewModal = document.getElementById('previewModal');
    const publishSuccess = document.getElementById('publishSuccess');

    let currentImageData = null;

    // --- Modern Upload Logic ---
    
    // Drag & Drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--primary)';
        dropZone.style.background = '#f7f9f2';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = '#d1d1d1';
        dropZone.style.background = '#fafafa';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleImageUpload(file);
        }
    });

    // File Input
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImageUpload(file);
    });

    function handleImageUpload(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentImageData = e.target.result;
            imagePreview.src = currentImageData;
            uploadContent.style.display = 'none';
            imagePreviewContainer.style.display = 'block';
            dropZone.style.borderColor = 'var(--primary)';
        };
        reader.readAsDataURL(file);
    }

    window.removeImage = function() {
        currentImageData = null;
        imagePreview.src = '';
        uploadContent.style.display = 'block';
        imagePreviewContainer.style.display = 'none';
        imageInput.value = '';
        dropZone.style.borderColor = '#d1d1d1';
    };

    // --- Form Submission ---
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!currentImageData) {
            alert('Veuillez ajouter une photo de votre produit.');
            return;
        }

        const name = document.getElementById('productName').value;
        const category = document.getElementById('productCategory').value;
        const price = document.getElementById('productPrice').value;
        const stock = document.getElementById('productStock').value;
        const expiry = document.getElementById('productExpiry').value;
        const origin = document.getElementById('productOrigin').value;
        const description = document.getElementById('productDesc').value;

        const user = JSON.parse(localStorage.getItem('currentUser'));
        
        const newProduct = {
            id: 'PROD-' + Date.now(),
            producer_id: user ? user.email : 'guest',
            name: name,
            cat: category,
            price: price,
            quantity: stock,
            expiry: expiry,
            origin: origin,
            description: description,
            img: currentImageData,
            status: 'pending',
            date_added: new Date().toLocaleDateString('fr-FR'),
            rating: '0.0',
            reviews_count: 0,
            sales: 0,
            views: 0
        };

        // Persistence
        let products = JSON.parse(localStorage.getItem('userProducts')) || [];
        products.push(newProduct);
        localStorage.setItem('userProducts', JSON.stringify(products));

        // Show Success
        publishSuccess.style.display = 'flex';
    });

    // --- Preview Modal Logic ---
    
    previewBtn.addEventListener('click', () => {
        // Fill Modal Data
        document.getElementById('modalPreviewName').textContent = document.getElementById('productName').value || 'Nom du Produit';
        document.getElementById('modalPreviewCat').textContent = document.getElementById('productCategory').options[document.getElementById('productCategory').selectedIndex].text;
        document.getElementById('modalPreviewPrice').textContent = document.getElementById('productPrice').value || '0';
        document.getElementById('modalPreviewOrigin').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${document.getElementById('productOrigin').value || 'Origine'}`;
        document.getElementById('modalPreviewDesc').textContent = document.getElementById('productDesc').value || 'Description courte...';
        
        if (currentImageData) {
            document.getElementById('modalPreviewImg').src = currentImageData;
        }

        // Open Modal
        previewModal.style.display = 'flex';
    });

    window.closePreviewModal = function() {
        previewModal.style.display = 'none';
    };

    // Close modal on outside click
    window.onclick = function(event) {
        if (event.target == previewModal) {
            closePreviewModal();
        }
    }
});
