document.addEventListener('DOMContentLoaded', () => {
    // Sélecteurs des éléments
    const userTypeButtons = document.querySelectorAll('.type-btn');
    const farmerForm = document.getElementById('farmerForm');
    const buyerForm = document.getElementById('buyerForm');
    const passwordToggles = document.querySelectorAll('.toggle-password');

    // Gestion du changement de type d'utilisateur
    userTypeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Mise à jour des boutons
            userTypeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Affichage du formulaire correspondant
            const userType = button.getAttribute('data-type');
            if (userType === 'farmer') {
                farmerForm.classList.remove('hidden');
                buyerForm.classList.add('hidden');
            } else {
                farmerForm.classList.add('hidden');
                buyerForm.classList.remove('hidden');
            }
        });
    });

    // Gestion de l'affichage/masquage des mots de passe
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const passwordInput = e.target.closest('.password-input').querySelector('input');
            const type = passwordInput.getAttribute('type');
            passwordInput.setAttribute('type', type === 'password' ? 'text' : 'password');
            toggle.textContent = type === 'password' ? '👁️‍🗨️' : '👁️';
        });
    });

    // Validation du formulaire agriculteur
    farmerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateFarmerForm()) {
            showNotification('success', 'Inscription réussie ! Redirection...');
            setTimeout(() => {
                redirectToUserTypePage('farmer', 'login');
            }, 2000);
        }
    });

    // Validation du formulaire acheteur
    buyerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateBuyerForm()) {
            showNotification('success', 'Inscription réussie ! Redirection...');
            setTimeout(() => {
                redirectToUserTypePage('buyer', 'login');
            }, 2000);
        }
    });

    // Fonction de validation du formulaire agriculteur
    function validateFarmerForm() {
        const fullname = document.getElementById('fullname').value;
        const phone = document.getElementById('phone').value;
        const location = document.getElementById('location').value;
        const farmSize = document.getElementById('farm-size').value;
        const products = Array.from(document.getElementById('products').selectedOptions).map(option => option.value);
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // Validation du nom
        if (fullname.length < 2) {
            showNotification('error', 'Le nom doit contenir au moins 2 caractères');
            return false;
        }

        // Validation du numéro de téléphone
        const phoneRegex = /^\+224[0-9]{8}$/;
        if (!phoneRegex.test(phone)) {
            showNotification('error', 'Format de numéro de téléphone invalide');
            return false;
        }

        // Validation de la localisation
        if (!location) {
            showNotification('error', 'Veuillez sélectionner une région');
            return false;
        }

        // Validation de la taille de l'exploitation
        if (farmSize <= 0) {
            showNotification('error', 'La taille de l\'exploitation doit être supérieure à 0');
            return false;
        }

        // Validation des produits
        if (products.length === 0) {
            showNotification('error', 'Veuillez sélectionner au moins un type de produit');
            return false;
        }

        // Validation du mot de passe
        if (password.length < 8) {
            showNotification('error', 'Le mot de passe doit contenir au moins 8 caractères');
            return false;
        }

        if (password !== confirmPassword) {
            showNotification('error', 'Les mots de passe ne correspondent pas');
            return false;
        }

        return true;
    }

    // Fonction de validation du formulaire acheteur
    function validateBuyerForm() {
        const companyName = document.getElementById('company-name').value;
        const buyerFullname = document.getElementById('buyer-fullname').value;
        const buyerPhone = document.getElementById('buyer-phone').value;
        const buyerEmail = document.getElementById('buyer-email').value;
        const buyerLocation = document.getElementById('buyer-location').value;
        const businessType = document.getElementById('business-type').value;
        const buyerPassword = document.getElementById('buyer-password').value;
        const buyerConfirmPassword = document.getElementById('buyer-confirm-password').value;

        // Validation du nom de l'entreprise
        if (companyName.length < 2) {
            showNotification('error', 'Le nom de l\'entreprise doit contenir au moins 2 caractères');
            return false;
        }

        // Validation du nom du responsable
        if (buyerFullname.length < 2) {
            showNotification('error', 'Le nom du responsable doit contenir au moins 2 caractères');
            return false;
        }

        // Validation du numéro de téléphone
        const phoneRegex = /^\+224[0-9]{8}$/;
        if (!phoneRegex.test(buyerPhone)) {
            showNotification('error', 'Format de numéro de téléphone invalide');
            return false;
        }

        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(buyerEmail)) {
            showNotification('error', 'Format d\'email invalide');
            return false;
        }

        // Validation de la localisation
        if (!buyerLocation) {
            showNotification('error', 'Veuillez sélectionner une région');
            return false;
        }

        // Validation du type d'activité
        if (!businessType) {
            showNotification('error', 'Veuillez sélectionner un type d\'activité');
            return false;
        }

        // Validation du mot de passe
        if (buyerPassword.length < 8) {
            showNotification('error', 'Le mot de passe doit contenir au moins 8 caractères');
            return false;
        }

        if (buyerPassword !== buyerConfirmPassword) {
            showNotification('error', 'Les mots de passe ne correspondent pas');
            return false;
        }

        return true;
    }

    // Fonction pour afficher les notifications
    function showNotification(type, message) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Style de la notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '5px',
            color: 'white',
            zIndex: '1000',
            opacity: '0',
            transition: 'opacity 0.3s ease'
        });

        // Couleurs selon le type
        if (type === 'success') {
            notification.style.backgroundColor = '#4CAF50';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#f44336';
        }

        // Animation d'apparition
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);

        // Disparition après 3 secondes
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}));