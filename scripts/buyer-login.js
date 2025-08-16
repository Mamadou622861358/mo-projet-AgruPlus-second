document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('buyerLoginForm');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.querySelector('.toggle-password');

    // Fonction pour afficher les messages de notification
    function showNotification(message, isError = false) {
        const notification = document.createElement('div');
        notification.className = `notification ${isError ? 'error' : 'success'}`;
        notification.textContent = message;
        
        // Ajouter la notification au début du formulaire
        loginForm.insertBefore(notification, loginForm.firstChild);

        // Supprimer la notification après 5 secondes
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // Gestion de l'affichage/masquage du mot de passe
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.textContent = type === 'password' ? '👁️' : '🔒';
    });

    // Validation du formulaire
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = passwordInput.value;

        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Veuillez entrer une adresse email valide', true);
            return;
        }

        // Validation du mot de passe
        if (password.length < 8) {
            showNotification('Le mot de passe doit contenir au moins 8 caractères', true);
            return;
        }

        // Simulation de l'envoi du formulaire
        // Remplacer par l'appel API réel
        showNotification('Connexion en cours...');
        
        // Simulation d'une requête API
        setTimeout(() => {
            // Redirection vers le tableau de bord après connexion réussie
            // window.location.href = 'dashboard.html';
            showNotification('Connexion réussie ! Redirection...');
        }, 2000);
    });
});