document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('productsTableBody');
    const totalCount = document.getElementById('totalProducts');
    const searchInput = document.getElementById('searchProducts');

    function loadProducts() {
        const products = JSON.parse(localStorage.getItem('userProducts')) || [];
        const user = JSON.parse(localStorage.getItem('currentUser'));
        
        // Filter by current user email if logged in
        const userProducts = user ? products.filter(p => p.producer_id === user.email) : products;
        
        renderTable(userProducts);
        totalCount.textContent = userProducts.length;
    }

    function renderTable(products) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const emptyMsg = {
            fr: 'Aucun produit trouvé. <a href="add-product.html">Ajoutez votre premier produit !</a>',
            en: 'No products found. <a href="add-product.html">Add your first product!</a>',
            ar: 'لم يتم العثور على منتجات. <a href="add-product.html">أضف منتجك الأول!</a>'
        };
        tableBody.innerHTML = '';
        if (products.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 40px;">${emptyMsg[lang] || emptyMsg.fr}</td></tr>`;
            return;
        }

        products.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="prod-info">
                        <img src="${p.img}" class="prod-img" alt="${p.name}">
                        <span class="prod-name">${p.name}</span>
                    </div>
                </td>
                <td><span class="cat-badge ${p.cat}">${p.cat.charAt(0).toUpperCase() + p.cat.slice(1)}</span></td>
                <td>${p.price} DZD</td>
                <td>${p.quantity || 'N/A'}</td>
                <td>${p.date_added || 'Récemment'}</td>
                <td>
                    <div class="action-btns">
                        <button class="delete-btn" onclick="deleteProduct('${p.id}')">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }

    window.deleteProduct = function(id) {
        const lang = localStorage.getItem('preferred-lang') || 'fr';
        const confirmMsg = {
            fr: 'Voulez-vous vraiment supprimer ce produit ?',
            en: 'Are you sure you want to delete this product?',
            ar: 'هل تريد حقًا حذف هذا المنتج؟'
        };
        if (confirm(confirmMsg[lang] || confirmMsg.fr)) {
            let products = JSON.parse(localStorage.getItem('userProducts')) || [];
            products = products.filter(p => p.id !== id);
            localStorage.setItem('userProducts', JSON.stringify(products));
            loadProducts();
            if (window.showNotification) window.showNotification('Produit supprimé.', 'success');
        }
    };

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const term = e.target.value.toLowerCase();
            const products = JSON.parse(localStorage.getItem('userProducts')) || [];
            const user = JSON.parse(localStorage.getItem('currentUser'));
            const userProducts = user ? products.filter(p => p.producer_id === user.email) : products;
            
            const filtered = userProducts.filter(p => p.name.toLowerCase().includes(term));
            renderTable(filtered);
        });
    }

    loadProducts();
});
