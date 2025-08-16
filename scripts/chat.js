// Configuration de Firebase (à remplacer par vos propres informations)
const firebaseConfig = {
    apiKey: "VOTRE_API_KEY",
    authDomain: "votre-app.firebaseapp.com",
    projectId: "votre-projet-id",
    storageBucket: "votre-bucket.appspot.com",
    messagingSenderId: "votre-sender-id",
    appId: "votre-app-id"
};

// Initialisation de Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Éléments du DOM
const chatContainer = document.querySelector('.chat-container');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const chatMessages = document.querySelector('.chat-messages');

// État de l'utilisateur
let currentUser = null;
let currentChat = null;

// Écouteur d'événements au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier si l'utilisateur est connecté
    firebase.auth().onAuthStateChanged(user => {
        if (user) {
            currentUser = user;
            loadChats();
        } else {
            window.location.href = 'login.html';
        }
    });

    // Écouteur pour l'envoi de messages
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});

// Charger la liste des conversations
async function loadChats() {
    const chatList = document.querySelector('.chat-list');
    chatList.innerHTML = '';

    const chatsSnapshot = await db.collection('chats')
        .where('participants', 'array-contains', currentUser.uid)
        .get();

    chatsSnapshot.forEach(doc => {
        const chat = doc.data();
        const chatElement = createChatElement(chat, doc.id);
        chatList.appendChild(chatElement);
    });
}

// Créer un élément de conversation
function createChatElement(chat, chatId) {
    const div = document.createElement('div');
    div.className = 'chat-item';
    div.innerHTML = `
        <div class="chat-info">
            <h3>${chat.name || 'Conversation'}</h3>
            <p class="last-message">${chat.lastMessage || 'Aucun message'}</p>
        </div>
    `;

    div.addEventListener('click', () => openChat(chatId));
    return div;
}

// Ouvrir une conversation
async function openChat(chatId) {
    currentChat = chatId;
    chatMessages.innerHTML = '';

    // Écouter les nouveaux messages
    db.collection('chats').doc(chatId)
        .collection('messages')
        .orderBy('timestamp')
        .onSnapshot(snapshot => {
            snapshot.docChanges().forEach(change => {
                if (change.type === 'added') {
                    const message = change.doc.data();
                    displayMessage(message);
                }
            });
            scrollToBottom();
        });
}

// Afficher un message
function displayMessage(message) {
    const div = document.createElement('div');
    div.className = `message ${message.userId === currentUser.uid ? 'sent' : 'received'}`;
    div.innerHTML = `
        <div class="message-content">
            <p>${message.text}</p>
            <span class="message-time">${formatTimestamp(message.timestamp)}</span>
        </div>
    `;
    chatMessages.appendChild(div);
}

// Envoyer un message
async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || !currentChat) return;

    try {
        await db.collection('chats').doc(currentChat)
            .collection('messages').add({
                text,
                userId: currentUser.uid,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });

        // Mettre à jour le dernier message
        await db.collection('chats').doc(currentChat).update({
            lastMessage: text,
            lastMessageTime: firebase.firestore.FieldValue.serverTimestamp()
        });

        messageInput.value = '';
    } catch (error) {
        console.error('Erreur lors de l\'envoi du message:', error);
        showNotification('error', 'Erreur lors de l\'envoi du message');
    }
}

// Formater l'horodatage
function formatTimestamp(timestamp) {
    if (!timestamp) return '';
    const date = timestamp.toDate();
    return date.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Faire défiler jusqu'au dernier message
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Afficher une notification
function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}