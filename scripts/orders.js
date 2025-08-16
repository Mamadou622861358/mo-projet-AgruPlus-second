// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', () => {
    // Sélectionner les éléments du DOM
    const searchInput = document.getElementById('search-order');
    const statusFilter = document.getElementById('status-filter');
    const periodFilter = document.getElementById('period-filter');
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');
    const applyFiltersBtn = document.querySelector('.btn-apply-filters');
    const ordersList = document.querySelector('.orders-list');
    const orderCards = document.querySelectorAll('.order-card');

    // Fonction pour filtrer les commandes
    function filterOrders() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;
        const selectedPeriod = periodFilter.value;
        const minPrice = parseFloat(priceMinInput.value) || 0;
        const maxPrice = parseFloat(priceMaxInput.value) || Infinity;

        orderCards.forEach(card => {
            let visible = true;

            // Filtrer par recherche
            const orderText = card.textContent.toLowerCase();
            if (!orderText.includes(searchTerm)) {
                visible = false;
            }

            // Filtrer par statut
            if (selectedStatus !== 'all') {
                const statusElement = card.querySelector('.order-status');
                const status = statusElement.textContent.toLowerCase();
                if (!status.includes(selectedStatus)) {
                    visible = false;
                }
            }

            // Filtrer par prix
            const priceText = card.querySelector('.total-amount').textContent;
            const price = parseFloat(priceText.replace(/[^0-9.-]+/g, ''));
            if (price < minPrice || price > maxPrice) {
                visible = false;
            }

            // Filtrer par période
            if (selectedPeriod !== 'all') {
                const dateText = card.querySelector('.order-date').textContent;
                const orderDate = new Date(dateText);
                const today = new Date();
                const diffTime = Math.abs(today - orderDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                switch (selectedPeriod) {
                    case 'last-week':
                        if (diffDays > 7) visible = false;
                        break;
                    case 'last-month':
                        if (diffDays > 30) visible = false;
                        break;
                    case 'last-3months':
                        if (diffDays > 90) visible = false;
                        break;
                    case 'last-year':
                        if (diffDays > 365) visible = false;
                        break;
                }
            }

            // Afficher ou masquer la carte
            card.style.display = visible ? 'block' : 'none';
        });

        // Mettre à jour l'affichage si aucun résultat
        updateEmptyState();
    }

    // Fonction pour mettre à jour l'état vide
    function updateEmptyState() {
        const visibleCards = document.querySelectorAll('.order-card[style="display: block"]');
        const emptyState = document.querySelector('.empty-state');

        if (visibleCards.length === 0) {
            if (!emptyState) {
                const emptyStateElement = document.createElement('div');
                emptyStateElement.className = 'empty-state';
                emptyStateElement.innerHTML = `
                    <div style="text-align: center; padding: 2rem; color: var(--dark-gray);">
                        <h3>Aucune commande trouvée</h3>
                        <p>Essayez de modifier vos filtres</p>
                    </div>
                `;
                ordersList.appendChild(emptyStateElement);
            }
        } else if (emptyState) {
            emptyState.remove();
        }
    }

    // Gérer la recherche en temps réel
    searchInput.addEventListener('input', filterOrders);

    // Gérer les changements de filtres
    statusFilter.addEventListener('change', filterOrders);
    periodFilter.addEventListener('change', filterOrders);

    // Gérer le bouton d'application des filtres
    applyFiltersBtn.addEventListener('click', filterOrders);

    // Gérer les boutons d'action
    document.addEventListener('click', (e) => {
        if (e.target.matches('.btn-details')) {
            const orderId = e.target.closest('.order-card')
                .querySelector('.order-info h3')
                .textContent.split('#')[1];
            // Simuler l'ouverture des détails
            showNotification(`Affichage des détails de la commande #${orderId}`);
        }

        if (e.target.matches('.btn-cancel')) {
            const orderId = e.target.closest('.order-card')
                .querySelector('.order-info h3')
                .textContent.split('#')[1];
            // Simuler l'annulation
            if (confirm(`Êtes-vous sûr de vouloir annuler la commande #${orderId} ?`)) {
                showNotification('Commande annulée avec succès', 'success');
                // Ici, vous pourriez ajouter la logique pour mettre à jour le statut
            }
        }

        if (e.target.matches('.btn-reorder')) {
            const orderId = e.target.closest('.order-card')
                .querySelector('.order-info h3')
                .textContent.split('#')[1];
            // Simuler la nouvelle commande
            showNotification('Les articles ont été ajoutés au panier', 'success');
        }

        if (e.target.matches('.btn-track')) {
            const orderId = e.target.closest('.order-card')
                .querySelector('.order-info h3')
                .textContent.split('#')[1];
            // Simuler le suivi
            showNotification(`Suivi de la commande #${orderId} en cours de chargement...`);
        }
    });

    // Fonction utilitaire pour afficher les notifications
    function showNotification(message, type = 'info') {
        // Créer l'élément de notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Styles de la notification
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '12px 24px',
            backgroundColor: type === 'success' ? '#4CAF50' : 
                           type === 'error' ? '#f44336' : '#2196F3',
            color: 'white',
            borderRadius: '4px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            zIndex: '1000',
            transition: 'all 0.3s ease',
            opacity: '0',
            transform: 'translateY(20px)'
        });
        
        // Ajouter au DOM
        document.body.appendChild(notification);
        
        // Déclencher l'animation d'entrée
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // Supprimer après 3 secondes
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
});