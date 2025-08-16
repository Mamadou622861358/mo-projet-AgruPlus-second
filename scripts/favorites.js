// Gestion des favoris

class FavoritesManager {
    constructor() {
        this.favorites = this.loadFavorites();
        this.setupEventListeners();
    }

    // Charger les favoris depuis le localStorage
    loadFavorites() {
        const storedFavorites = localStorage.getItem('favorites');
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    }

    // Sauvegarder les favoris dans le localStorage
    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    // Ajouter un produit aux favoris
    addToFavorites(product) {
        if (!this.isInFavorites(product.id)) {
            this.favorites.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                seller: product.seller,
                addedAt: new Date().toISOString()
            });
            this.saveFavorites();
            this.updateFavoriteButton(product.id, true);
            this.showNotification('Produit ajouté aux favoris');
        }
    }

    // Retirer un produit des favoris
    removeFromFavorites(productId) {
        const index = this.favorites.findIndex(item => item.id === productId);
        if (index !== -1) {
            this.favorites.splice(index, 1);
            this.saveFavorites();
            this.updateFavoriteButton(productId, false);
            this.showNotification('Produit retiré des favoris');
        }
    }

    // Vérifier si un produit est dans les favoris
    isInFavorites(productId) {
        return this.favorites.some(item => item.id === productId);
    }

    // Mettre à jour l'apparence du bouton favori
    updateFavoriteButton(productId, isFavorite) {
        const button = document.querySelector(`[data-favorite-id="${productId}"]`);
        if (button) {
            button.classList.toggle('active', isFavorite);
            button.setAttribute('aria-pressed', isFavorite);
            button.title = isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris';
        }
    }

    // Afficher une notification
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Configurer les écouteurs d'événements
    setupEventListeners() {
        document.addEventListener('click', (e) => {
            const favoriteButton = e.target.closest('.favorite-button');
            if (favoriteButton) {
                const productId = favoriteButton.dataset.favoriteId;
                if (this.isInFavorites(productId)) {
                    this.removeFromFavorites(productId);
                } else {
                    const product = this.getProductDetails(favoriteButton);
                    this.addToFavorites(product);
                }
            }
        });
    }

    // Récupérer les détails d'un produit depuis son bouton favori
    getProductDetails(button) {
        const productCard = button.closest('.product-card');
        return {
            id: button.dataset.favoriteId,
            name: productCard.querySelector('.product-name').textContent,
            price: productCard.querySelector('.product-price').dataset.price,
            image: productCard.querySelector('.product-image').src,
            seller: productCard.querySelector('.product-seller').textContent
        };
    }

    // Afficher la liste des favoris
    displayFavorites(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (this.favorites.length === 0) {
            container.innerHTML = '<p class="empty-favorites">Aucun produit dans vos favoris</p>';
            return;
        }

        container.innerHTML = this.favorites
            .map(product => this.createFavoriteCard(product))
            .join('');
    }

    // Créer une carte de produit favori
    createFavoriteCard(product) {
        return `
            <div class="favorite-card" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="favorite-image">
                <div class="favorite-details">
                    <h3 class="favorite-name">${product.name}</h3>
                    <p class="favorite-price">${product.price} GNF</p>
                    <p class="favorite-seller">Vendeur: ${product.seller}</p>
                    <p class="favorite-date">Ajouté le ${new Date(product.addedAt).toLocaleDateString()}</p>
                </div>
                <div class="favorite-actions">
                    <button class="btn-remove" onclick="favoritesManager.removeFromFavorites('${product.id}')">
                        Retirer
                    </button>
                    <button class="btn-cart" onclick="addToCart('${product.id}')">
                        Ajouter au panier
                    </button>
                </div>
            </div>
        `;
    }

    // Filtrer les favoris
    filterFavorites(query) {
        const filteredFavorites = this.favorites.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.seller.toLowerCase().includes(query.toLowerCase())
        );
        return filteredFavorites;
    }

    // Trier les favoris
    sortFavorites(criteria) {
        const sortedFavorites = [...this.favorites];
        switch (criteria) {
            case 'date-asc':
                sortedFavorites.sort((a, b) => new Date(a.addedAt) - new Date(b.addedAt));
                break;
            case 'date-desc':
                sortedFavorites.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
                break;
            case 'price-asc':
                sortedFavorites.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
                break;
            case 'price-desc':
                sortedFavorites.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
                break;
            case 'name':
                sortedFavorites.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
        return sortedFavorites;
    }
}

// Initialiser le gestionnaire de favoris
const favoritesManager = new FavoritesManager();

// Exporter le gestionnaire pour une utilisation dans d'autres fichiers
export default favoritesManager;