document.addEventListener('DOMContentLoaded', function() {
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const dropZone = document.getElementById('dropZone');
    const publishSuccess = document.getElementById('publishSuccess');
    const submitBtn = document.querySelector('.submit-product-btn');
    let uploadedImages = [];

    // --- Auto-Categorization based on Role ---
    const user = JSON.parse(localStorage.getItem('currentUser'));
    // Simplification: No automatic prodType anymore, but we can set a default if needed.
    const catSelect = document.getElementById('productCategory');
    if (catSelect) {
        catSelect.value = 'artisanal';
    }
    submitBtn.disabled = true; // MUST be disabled until certificate is valid (OCR check)


    // --- Image Preview Handler ---
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            handleFiles(e.target.files);
        });
    }

    // --- Drag and Drop Logic ---
    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.add('drag-over'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.remove('drag-over'), false);
        });

        dropZone.addEventListener('drop', handleDrop, false);

        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFiles(files);
        }
    }

    function handleFiles(files) {
        const fileList = [...files];
        
        // Limit to 5 images
        if (uploadedImages.length + fileList.length > 5) {
            alert('Vous ne pouvez pas ajouter plus de 5 photos par produit.');
            return;
        }

        fileList.forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const imgUrl = e.target.result;
                    uploadedImages.push({ id: Date.now() + Math.random(), url: imgUrl });
                    renderPreviews();
                    // Update Preview Card Main Image
                    const previewImg = document.getElementById('previewImg');
                    if (previewImg) previewImg.src = imgUrl;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    function renderPreviews() {
        imagePreview.innerHTML = '';
        uploadedImages.forEach((img, index) => {
            const div = document.createElement('div');
            div.className = 'preview-item';
            div.innerHTML = `
                <img src="${img.url}" alt="Aperçu ${index + 1}">
                <button type="button" class="remove-img-btn" onclick="removeImage(${img.id})">
                    <i class="fa-solid fa-times"></i>
                </button>
            `;
            imagePreview.appendChild(div);
        });
    }

    window.removeImage = function(id) {
        uploadedImages = uploadedImages.filter(img => img.id !== id);
        renderPreviews();
        // Reset Preview Card Image if no images left
        if (uploadedImages.length === 0) {
            const previewImg = document.getElementById('previewImg');
            if (previewImg) previewImg.src = 'https://images.unsplash.com/photo-1547496613-4e193fb40723?auto=format&fit=crop&q=80&w=800';
        } else {
            const previewImg = document.getElementById('previewImg');
            if (previewImg) previewImg.src = uploadedImages[0].url;
        }
    };

    // --- Form Submission Real Simulation ---
    if (addProductForm) {
        addProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!isOcrVerified) {
                alert("Vous devez d'abord importer et valider un certificat d'analyse (Année 2026 + Laboratoire).");
                return;
            }
            const name = document.getElementById('productName').value;
            const price = document.getElementById('productPrice').value;
            const category = document.getElementById('productCategory').value;
            const essential = document.getElementById('productEssential').value;
            const desc = document.getElementById('productDesc').value;
            const labDoc = document.getElementById('labDoc').files[0];

            // Get the first image as the main product image (or a placeholder)
            let productImg = 'https://images.unsplash.com/photo-1547496613-4e193fb40723?auto=format&fit=crop&q=80&w=800';
            if (uploadedImages.length > 0) {
                productImg = uploadedImages[0].url;
            }

            // Create new product object
            const newProduct = {
                id: 'prod_' + Date.now(),
                cat: category,
                name: name,
                price: parseFloat(price),
                quantity: document.getElementById('productStock').value || '0',
                img: productImg,
                desc: desc,
                hasLabDoc: !!labDoc,
                producer_id: user ? user.email : 'guest',
                date_added: new Date().toLocaleDateString()
            };

            // Save to localStorage
            const existingProducts = JSON.parse(localStorage.getItem('userProducts')) || [];
            existingProducts.unshift(newProduct);
            localStorage.setItem('userProducts', JSON.stringify(existingProducts));

            // --- Generate QR Code ---
            const productId = newProduct.id;
            const productUrl = `${window.location.origin}/product.php?id=${productId}`;
            
            // Clear previous QR if any
            document.getElementById('qrcode').innerHTML = '';
            
            // Create New QR
            new QRCode(document.getElementById("qrcode"), {
                text: productUrl,
                width: 180,
                height: 180,
                colorDark : "#3a4710", // Primary Dark Green
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });

            // Show QR Area
            document.getElementById('productQrArea').style.display = 'block';
            window.lastGeneratedUrl = productUrl; // For copying

            // Hide form and show success
            addProductForm.style.display = 'none';
            document.querySelector('.form-header').style.display = 'none';
            publishSuccess.style.display = 'block';
            
            // Notification toast (optional)
            if (window.showNotification) {
                window.showNotification('Votre produit est en ligne !');
            }
        });
    }

    // --- Helper Functions for QR ---
    window.downloadQRCode = function() {
        const qrImg = document.querySelector('#qrcode img');
        if (qrImg) {
            const link = document.createElement('a');
            link.href = qrImg.src;
            link.download = 'nutriscope-product-qr.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    window.copyProductLink = function() {
        if (window.lastGeneratedUrl) {
            navigator.clipboard.writeText(window.lastGeneratedUrl).then(() => {
                if (window.showNotification) {
                    window.showNotification('Lien copié dans le presse-papier !');
                } else {
                    alert('Lien copié !');
                }
            });
        }
    };

    // --- OCR Laboratory Verification ---
    const labDocInput = document.getElementById('labDoc');
    const ocrStatus = document.getElementById('ocrStatus');
    const ocrMessage = document.getElementById('ocrMessage');
    const ocrScanBar = document.getElementById('ocrScanBar');
    
    let isOcrVerified = false;

    if (labDocInput) {
        labDocInput.addEventListener('change', async function(e) {
            const file = e.target.files[0];
            if (!file) return;

            // Reset state
            isOcrVerified = false;
            ocrStatus.className = 'ocr-status-container scanning';
            ocrScanBar.style.display = 'block';
            ocrMessage.innerHTML = '<div class="ocr-loader"></div> Analyse du document en cours...';

            try {
                // Initialize Tesseract Worker
                const worker = await Tesseract.createWorker('fra+eng');
                
                // Recognize text
                const { data: { text } } = await worker.recognize(file);
                await worker.terminate();

                const processedText = text.toLowerCase();
                console.log('OCR Result:', processedText);

                // Validation Criteria: "2026" and ("laboratoire" or "lab")
                const hasYear = processedText.includes('2026');
                const hasLab = processedText.includes('laboratoire') || processedText.includes('institut') || processedText.includes('lab');

                if (hasYear && hasLab) {
                    isOcrVerified = true;
                    submitBtn.disabled = false;
                    ocrStatus.className = 'ocr-status-container success';
                    ocrScanBar.style.display = 'none';
                    ocrMessage.innerHTML = '<i class="fa-solid fa-check-circle"></i> Document validé (Année 2026 et Laboratoire détectés)';
                    if (window.showNotification) window.showNotification('Document certifié avec succès !', 'success');
                } else {
                    ocrStatus.className = 'ocr-status-container error';
                    ocrScanBar.style.display = 'none';
                    let errorMsg = 'Validation échouée : ';
                    if (!hasYear) errorMsg += 'Année 2026 manquante. ';
                    if (!hasLab) errorMsg += 'Mention "Laboratoire" introuvable. ';
                    ocrMessage.innerHTML = '<i class="fa-solid fa-times-circle"></i> ' + errorMsg;
                }
            } catch (err) {
                console.error('OCR Error:', err);
                ocrStatus.className = 'ocr-status-container error';
                ocrScanBar.style.display = 'none';
                ocrMessage.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Erreur lors du scan. Veuillez réessayer.';
            }
        });
    }

    // --- REAL-TIME PREVIEW LOGIC ---
    const previewInputs = {
        'productName': 'previewName',
        'productPrice': 'previewPrice',
        'productCategory': 'previewCat',
        'productEssential': 'previewEssential'
    };

    Object.keys(previewInputs).forEach(inputId => {
        const input = document.getElementById(inputId);
        const previewElement = document.getElementById(previewInputs[inputId]);

        if (input && previewElement) {
            input.addEventListener('input', () => {
                let value = input.value;
                if (inputId === 'productPrice') {
                    value = value || '0';
                }
                if (inputId === 'productCategory') {
                    const options = {
                        'primary': 'Primaire',
                        'industrial': 'Industriel',
                        'artisanal': 'Artisanal',
                        'bio': 'Biologique',
                        'integrated': 'Intégré'
                    };
                    value = options[value] || value;
                }
                previewElement.textContent = value || (inputId === 'productName' ? 'Nom du Produit' : '...');
            });
        }
    });

    // --- PREVIEW MODAL TOGGLE ---
    const previewBtn = document.getElementById('previewBtn');
    const previewModal = document.getElementById('productPreviewModal');
    
    if (previewBtn && previewModal) {
        previewBtn.addEventListener('click', () => {
            previewModal.style.display = 'flex';
        });
    }

    // Modal close when clicking outside
    if (previewModal) {
        previewModal.addEventListener('click', (e) => {
            if (e.target === previewModal) {
                previewModal.style.display = 'none';
            }
        });
    }
});

// Global close function for the X button
window.closePreviewModal = function() {
    const modal = document.getElementById('productPreviewModal');
    if (modal) modal.style.display = 'none';
};
