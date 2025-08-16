// Configuration des notifications
const notificationConfig = {
    vapidKey: 'VOTRE_CLE_VAPID_PUBLIQUE' // À remplacer par votre clé VAPID
};

// État des notifications
let notificationsEnabled = false;

// Initialisation des notifications
document.addEventListener('DOMContentLoaded', () => {
    initializeNotifications();
    setupNotificationListeners();
});

// Initialiser les notifications
async function initializeNotifications() {
    try {
        // Vérifier si le navigateur supporte les notifications
        if (!('Notification' in window)) {
            console.log('Ce navigateur ne supporte pas les notifications desktop');
            return;
        }

        // Demander la permission
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            notificationsEnabled = true;
            registerServiceWorker();
        }
    } catch (error) {
        console.error('Erreur lors de l\'initialisation des notifications:', error);
    }
}

// Enregistrer le service worker pour les notifications
async function registerServiceWorker() {
    try {
        const registration = await navigator.serviceWorker.register('/service-worker.js');
        const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: notificationConfig.vapidKey
        });

        // Envoyer la subscription au serveur
        await sendSubscriptionToServer(subscription);
    } catch (error) {
        console.error('Erreur lors de l\'enregistrement du service worker:', error);
    }
}

// Envoyer la subscription au serveur
async function sendSubscriptionToServer(subscription) {
    try {
        const response = await fetch('/api/notifications/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(subscription)
        });

        if (!response.ok) {
            throw new Error('Erreur lors de l\'envoi de la subscription');
        }
    } catch (error) {
        console.error('Erreur lors de l\'envoi de la subscription:', error);
    }
}

// Configurer les écouteurs d'événements pour les notifications
function setupNotificationListeners() {
    // Écouter les nouveaux messages
    firebase.firestore().collection('messages')
        .where('recipientId', '==', getCurrentUserId())
        .where('read', '==', false)
        .onSnapshot(snapshot => {
            snapshot.docChanges().forEach(change => {
                if (change.type === 'added') {
                    const message = change.doc.data();
                    showMessageNotification(message);
                }
            });
        });

    // Écouter les nouvelles commandes
    firebase.firestore().collection('orders')
        .where('sellerId', '==', getCurrentUserId())
        .where('status', '==', 'new')
        .onSnapshot(snapshot => {
            snapshot.docChanges().forEach(change => {
                if (change.type === 'added') {
                    const order = change.doc.data();
                    showOrderNotification(order);
                }
            });
        });
}

// Afficher une notification de message
function showMessageNotification(message) {
    if (!notificationsEnabled) return;

    const notification = new Notification('Nouveau message', {
        body: `${message.senderName}: ${message.content}`,
        icon: '/assets/icons/message-icon.png',
        badge: '/assets/icons/badge-icon.png',
        tag: `message-${message.id}`,
        data: {
            type: 'message',
            messageId: message.id
        }
    });

    notification.onclick = function() {
        window.focus();
        navigateToMessage(message.id);
    };
}

// Afficher une notification de commande
function showOrderNotification(order) {
    if (!notificationsEnabled) return;

    const notification = new Notification('Nouvelle commande', {
        body: `Commande #${order.orderNumber} - ${order.total} GNF`,
        icon: '/assets/icons/order-icon.png',
        badge: '/assets/icons/badge-icon.png',
        tag: `order-${order.id}`,
        data: {
            type: 'order',
            orderId: order.id
        }
    });

    notification.onclick = function() {
        window.focus();
        navigateToOrder(order.id);
    };
}

// Naviguer vers un message
function navigateToMessage(messageId) {
    window.location.href = `/chat.html?message=${messageId}`;
}

// Naviguer vers une commande
function navigateToOrder(orderId) {
    window.location.href = `/orders.html?order=${orderId}`;
}

// Obtenir l'ID de l'utilisateur courant
function getCurrentUserId() {
    const user = firebase.auth().currentUser;
    return user ? user.uid : null;
}

// Exporter les fonctions nécessaires
export {
    initializeNotifications,
    showMessageNotification,
    showOrderNotification
};