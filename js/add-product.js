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

    // --- Fetch Categories ---
    const categorySelect = document.getElementById('productCategory');
    if (categorySelect) {
        categorySelect.innerHTML = '<option value="">Chargement des catégories...</option>';
        fetch('http://127.0.0.1:8080/api/categories/')
            .then(res => {
                if (!res.ok) throw new Error("Status " + res.status);
                return res.json();
            })
            .then(data => {
                if (data && data.length > 0) {
                    categorySelect.innerHTML = data.map(cat => `<option value="${cat.id}">${cat.name_fr}</option>`).join('');
                } else {
                    categorySelect.innerHTML = '<option value="">Aucune catégorie disponible</option>';
                }
            })
            .catch(err => {
                console.error("Erreur de chargement des catégories:", err);
                categorySelect.innerHTML = '<option value="">Erreur de chargement (Serveur éteint ?)</option>';
            });
    }

    // --- Form Submission ---
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        if (!currentImageData) {
            alert('Veuillez ajouter une photo de votre produit.');
            return;
        }

        const name = document.getElementById('productName').value;
        const category = document.getElementById('productCategory').value;
        const price = document.getElementById('productPrice').value;
        const stock = document.getElementById('productStock').value;
        const description = document.getElementById('productDesc').value;

        if (!category) {
            alert('Veuillez sélectionner une catégorie valide.');
            return;
        }

        const token = localStorage.getItem('accessToken');
        if (!token) {
            alert('Vous devez être connecté en tant que producteur pour ajouter un produit.');
            return;
        }

        const newProduct = {
            name_fr: name,
            name_en: name, // Default fallback
            category: parseInt(category),
            price: price,
            quantity: parseInt(stock),
            description: description,
            image_url: currentImageData
        };

        try {
            const response = await fetch('http://127.0.0.1:8080/api/products/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify(newProduct)
            });

            if (!response.ok) {
                let errMsg = "Erreur lors de la création du produit.";
                try {
                    const errData = await response.json();
                    console.error("API Error:", errData);
                    if (errData.detail) {
                        errMsg = errData.detail;
                    } else {
                        // Format field-specific validation errors nicely
                        const errorsList = [];
                        for (const [key, val] of Object.entries(errData)) {
                            const valMsg = Array.isArray(val) ? val.join(", ") : val;
                            errorsList.push(`${key}: ${valMsg}`);
                        }
                        if (errorsList.length > 0) {
                            errMsg = "Erreurs de validation :\n" + errorsList.join("\n");
                        }
                    }
                } catch (jsonErr) {
                    console.error("Failed to parse error JSON:", jsonErr);
                }
                throw new Error(errMsg);
            }

            // Show Success
            publishSuccess.style.display = 'flex';
        } catch (error) {
            alert(error.message);
        }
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
