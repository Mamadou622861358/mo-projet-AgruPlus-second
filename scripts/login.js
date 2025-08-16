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
            showNotification('success', 'Connexion réussie ! Redirection...');
            setTimeout(() => {
                window.location.href = 'farmer-dashboard.html';
            }, 2000);
        }
    });

    // Validation du formulaire acheteur
    buyerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateBuyerForm()) {
            showNotification('success', 'Connexion réussie ! Redirection...');
            setTimeout(() => {
                window.location.href = 'buyer-dashboard.html';
            }, 2000);
        }
    });

    // Fonction de validation du formulaire agriculteur
    function validateFarmerForm() {
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;

        // Validation du numéro de téléphone
        const phoneRegex = /^\+224[0-9]{8}$/;
        if (!phoneRegex.test(phone)) {
            showNotification('error', 'Format de numéro de téléphone invalide');
            return false;
        }

        // Validation du mot de passe
        if (password.length < 8) {
            showNotification('error', 'Le mot de passe doit contenir au moins 8 caractères');
            return false;
        }

        return true;
    }

    // Fonction de validation du formulaire acheteur
    function validateBuyerForm() {
        const email = document.getElementById('buyer-email').value;
        const password = document.getElementById('buyer-password').value;

        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('error', 'Format d\'email invalide');
            return false;
        }

        // Validation du mot de passe
        if (password.length < 8) {
            showNotification('error', 'Le mot de passe doit contenir au moins 8 caractères');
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
});