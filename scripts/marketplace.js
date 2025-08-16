document.addEventListener('DOMContentLoaded', () => {
    // Sélecteurs des éléments
    const filterCheckboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');
    const priceInputs = document.querySelectorAll('.price-input');
    const btnReset = document.querySelector('.btn-reset');
    const viewButtons = document.querySelectorAll('.view-btn');
    const sortSelect = document.getElementById('sort');
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');

    // Gestion des filtres
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            applyFilters();
        });
    });

    // Gestion du filtre de prix
    let priceTimeout;
    priceInputs.forEach(input => {
        input.addEventListener('input', () => {
            clearTimeout(priceTimeout);
            priceTimeout = setTimeout(() => {
                applyFilters();
            }, 500);
        });
    });

    // Réinitialisation des filtres
    btnReset.addEventListener('click', () => {
        filterCheckboxes.forEach(checkbox => checkbox.checked = false);
        priceInputs.forEach(input => input.value = '');
        applyFilters();
    });

    // Changement de vue (grille/liste)
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const view = button.getAttribute('data-view');
            document.querySelector('.products-grid').className = `products-${view}`;
            viewButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Tri des produits
    sortSelect.addEventListener('change', () => {
        const sortValue = sortSelect.value;
        sortProducts(sortValue);
    });

    // Gestion des favoris
    favoriteButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
            const icon = button.querySelector('i');
            if (button.classList.contains('active')) {
                icon.className = 'fas fa-heart';
                showNotification('success', 'Produit ajouté aux favoris');
            } else {
                icon.className = 'far fa-heart';
                showNotification('info', 'Produit retiré des favoris');
            }
        });
    });

    // Gestion du panier
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const cartCount = document.querySelector('.cart-count');
            cartCount.textContent = parseInt(cartCount.textContent) + 1;
            showNotification('success', `${productName} ajouté au panier`);
        });
    });

    // Fonction d'application des filtres
    function applyFilters() {
        const selectedCategories = Array.from(document.querySelectorAll('.filter-options input[name="category"]:checked'))
            .map(input => input.value);
        const selectedRegions = Array.from(document.querySelectorAll('.filter-options input[name="region"]:checked'))
            .map(input => input.value);
        const selectedCertifications = Array.from(document.querySelectorAll('.filter-options input[name="certification"]:checked'))
            .map(input => input.value);
        const minPrice = document.querySelector('.price-range input[placeholder="Min"]').value;
        const maxPrice = document.querySelector('.price-range input[placeholder="Max"]').value;

        // Simuler le filtrage des produits
        console.log('Filtres appliqués:', {
            categories: selectedCategories,
            regions: selectedRegions,
            certifications: selectedCertifications,
            price: { min: minPrice, max: maxPrice }
        });
    }

    // Fonction de tri des produits
    function sortProducts(sortValue) {
        const productsGrid = document.querySelector('.products-grid');
        const products = Array.from(productsGrid.children);

        products.sort((a, b) => {
            const priceA = parseFloat(a.querySelector('.product-price').textContent.replace(/[^0-9.-]+/g, ''));
            const priceB = parseFloat(b.querySelector('.product-price').textContent.replace(/[^0-9.-]+/g, ''));

            switch (sortValue) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'popular':
                    const ratingA = parseFloat(a.querySelector('.product-rating').textContent);
                    const ratingB = parseFloat(b.querySelector('.product-rating').textContent);
                    return ratingB - ratingA;
                default: // 'recent'
                    return 0; // Maintenir l'ordre actuel
            }
        });

        // Réinsérer les produits triés
        products.forEach(product => productsGrid.appendChild(product));
    }

    // Fonction d'affichage des notifications
    function showNotification(type, message) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Style de la notification
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '1rem',
            borderRadius: '4px',
            backgroundColor: type === 'success' ? '#2ecc71' : '#3498db',
            color: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease',
            opacity: '0',
            transform: 'translateY(100%)'
        });

        // Animation d'entrée
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);

        // Suppression automatique
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
});