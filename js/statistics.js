// Importation de Chart.js pour les graphiques
document.addEventListener('DOMContentLoaded', function() {
    // Initialisation des graphiques
    initializeCharts();

    // Gestionnaire d'événements pour le sélecteur de période
    const periodSelector = document.getElementById('period-selector');
    if (periodSelector) {
        periodSelector.addEventListener('change', updateStatistics);
    }

    // Gestionnaire pour le bouton de rafraîchissement
    const refreshButton = document.querySelector('.btn-refresh');
    if (refreshButton) {
        refreshButton.addEventListener('click', refreshStatistics);
    }

    // Gestionnaire pour le bouton d'exportation
    const exportButton = document.querySelector('.btn-export');
    if (exportButton) {
        exportButton.addEventListener('click', exportStatistics);
    }
});

// Fonction pour initialiser les graphiques
function initializeCharts() {
    // Graphique d'évolution des ventes
    const salesCtx = document.getElementById('sales-evolution');
    if (salesCtx) {
        new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Ventes',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#4CAF50',
                    tension: 0.4,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Évolution des ventes'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Graphique des produits les plus vendus
    const productsCtx = document.getElementById('top-products');
    if (productsCtx) {
        new Chart(productsCtx, {
            type: 'bar',
            data: {
                labels: ['Tomates', 'Pommes', 'Carottes', 'Oignons', 'Laitue'],
                datasets: [{
                    label: 'Quantité vendue',
                    data: [150, 120, 100, 80, 60],
                    backgroundColor: '#ff9800'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Produits les plus vendus'
                    }
                }
            }
        });
    }

    // Graphique du statut des commandes
    const ordersCtx = document.getElementById('order-status');
    if (ordersCtx) {
        new Chart(ordersCtx, {
            type: 'doughnut',
            data: {
                labels: ['Livrées', 'En cours', 'En attente'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: ['#4caf50', '#2196f3', '#ff9800']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Statut des commandes'
                    }
                }
            }
        });
    }

    // Graphique des ventes par région
    const regionsCtx = document.getElementById('sales-by-region');
    if (regionsCtx) {
        new Chart(regionsCtx, {
            type: 'pie',
            data: {
                labels: ['Nord', 'Sud', 'Est', 'Ouest', 'Centre'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        '#4caf50',
                        '#2196f3',
                        '#ff9800',
                        '#f44336',
                        '#9c27b0'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Ventes par région'
                    }
                }
            }
        });
    }
}

// Fonction pour mettre à jour les statistiques
function updateStatistics(event) {
    const period = event.target.value;
    showLoadingState();

    // Simulation d'une requête API
    setTimeout(() => {
        // Mise à jour des statistiques rapides
        updateQuickStats(period);
        // Mise à jour des graphiques
        updateCharts(period);
        // Mise à jour des tableaux
        updateTables(period);

        hideLoadingState();
        showNotification('Statistiques mises à jour avec succès');
    }, 1000);
}

// Fonction pour rafraîchir les statistiques
function refreshStatistics() {
    showLoadingState();

    // Simulation d'une requête API
    setTimeout(() => {
        // Actualisation de toutes les données
        initializeCharts();
        updateQuickStats('today');
        updateTables('today');

        hideLoadingState();
        showNotification('Statistiques actualisées');
    }, 1000);
}

// Fonction pour exporter les statistiques
function exportStatistics() {
    showLoadingState();

    // Simulation de l'export
    setTimeout(() => {
        // Création d'un objet Blob pour le téléchargement
        const data = {
            date: new Date().toISOString(),
            stats: {
                sales: 'données des ventes',
                products: 'données des produits',
                orders: 'données des commandes',
                regions: 'données des régions'
            }
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `statistics_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        hideLoadingState();
        showNotification('Export des statistiques terminé');
    }, 1500);
}

// Fonctions utilitaires
function showLoadingState() {
    // Ajout d'une classe loading aux éléments concernés
    document.querySelectorAll('.chart-card, .table-card, .stat-card').forEach(card => {
        card.classList.add('loading');
    });
}

function hideLoadingState() {
    // Suppression de la classe loading
    document.querySelectorAll('.loading').forEach(element => {
        element.classList.remove('loading');
    });
}

function showNotification(message) {
    // Création d'une notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Animation de la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Suppression de la notification après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Fonctions de mise à jour des données
function updateQuickStats(period) {
    // Mise à jour des statistiques rapides en fonction de la période
    const stats = getStatsByPeriod(period);
    document.querySelectorAll('.stat-value').forEach((element, index) => {
        element.textContent = stats[index];
    });
}

function updateCharts(period) {
    // Mise à jour des données des graphiques en fonction de la période
    const chartData = getChartDataByPeriod(period);
    // Mise à jour de chaque graphique avec les nouvelles données
}

function updateTables(period) {
    // Mise à jour des données des tableaux en fonction de la période
    const tableData = getTableDataByPeriod(period);
    // Mise à jour de chaque tableau avec les nouvelles données
}

// Fonctions de récupération des données (à implémenter avec de vraies données)
function getStatsByPeriod(period) {
    // Retourne les statistiques en fonction de la période
    return ['150', '1200€', '85%', '25'];
}

function getChartDataByPeriod(period) {
    // Retourne les données des graphiques en fonction de la période
    return {};
}

function getTableDataByPeriod(period) {
    // Retourne les données des tableaux en fonction de la période
    return {};
}