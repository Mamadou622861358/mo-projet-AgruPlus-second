// Service Worker pour la gestion des notifications

const CACHE_NAME = 'agri-market-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles/main.css',
    '/scripts/main.js',
    '/assets/icons/notification-icon.png'
];

// Installation du Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Activation du Service Worker
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Gestion des notifications push
self.addEventListener('push', event => {
    if (!event.data) return;

    const data = event.data.json();
    const options = {
        body: data.body,
        icon: '/assets/icons/notification-icon.png',
        badge: '/assets/icons/badge-icon.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1,
            url: data.url
        },
        actions: [
            {
                action: 'explore',
                title: 'Voir les détails',
                icon: '/assets/icons/checkmark.png'
            },
            {
                action: 'close',
                title: 'Fermer',
                icon: '/assets/icons/close.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', event => {
    const notification = event.notification;
    const action = event.action;
    const data = notification.data;

    notification.close();

    if (action === 'explore') {
        event.waitUntil(
            clients.openWindow(data.url)
        );
    }
});

// Gestion des fermetures de notifications
self.addEventListener('notificationclose', event => {
    const notification = event.notification;
    const data = notification.data;

    // Enregistrer les statistiques de notification
    console.log('Notification fermée:', data.primaryKey);
});

// Stratégie de mise en cache et de récupération
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});

// Synchronisation en arrière-plan
self.addEventListener('sync', event => {
    if (event.tag === 'sync-notifications') {
        event.waitUntil(
            // Synchroniser les notifications en attente
            syncNotifications()
        );
    }
});

// Fonction pour synchroniser les notifications
async function syncNotifications() {
    try {
        const notifications = await getNotificationsFromIndexedDB();
        for (const notification of notifications) {
            await sendNotification(notification);
            await markNotificationAsSent(notification.id);
        }
    } catch (error) {
        console.error('Erreur lors de la synchronisation des notifications:', error);
    }
}

// Fonction pour récupérer les notifications depuis IndexedDB
async function getNotificationsFromIndexedDB() {
    // Implémentation de la récupération des notifications depuis IndexedDB
    return [];
}

// Fonction pour envoyer une notification
async function sendNotification(notification) {
    // Implémentation de l'envoi de notification
    return Promise.resolve();
}

// Fonction pour marquer une notification comme envoyée
async function markNotificationAsSent(notificationId) {
    // Implémentation du marquage d'une notification comme envoyée
    return Promise.resolve();
}