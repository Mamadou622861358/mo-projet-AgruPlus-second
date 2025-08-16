document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('buyerRegisterForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');

    // Fonction pour afficher les messages de notification
    function showNotification(message, isError = false) {
        const notification = document.createElement('div');
        notification.className = `notification ${isError ? 'error' : 'success'}`;
        notification.textContent = message;
        
        // Ajouter la notification au début du formulaire
        registerForm.insertBefore(notification, registerForm.firstChild);

        // Supprimer la notification après 5 secondes
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // Gestion de l'affichage/masquage des mots de passe
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🔒';
        });
    });

    // Validation du formulaire
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Récupération des valeurs
        const companyName = document.getElementById('company-name').value;
        const businessType = document.getElementById('business-type').value;
        const registrationNumber = document.getElementById('registration-number').value;
        const contactName = document.getElementById('contact-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const terms = document.querySelector('input[name="terms"]').checked;

        // Validation des champs obligatoires
        if (!companyName || !businessType || !registrationNumber || !contactName || 
            !email || !phone || !address || !password || !confirmPassword) {
            showNotification('Veuillez remplir tous les champs obligatoires', true);
            return;
        }

        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Veuillez entrer une adresse email valide', true);
            return;
        }

        // Validation du numéro de téléphone
        const phoneRegex = /^\+224[0-9]{8}$/;
        if (!phoneRegex.test(phone)) {
            showNotification('Veuillez entrer un numéro de téléphone valide (+224XXXXXXXX)', true);
            return;
        }

        // Validation du mot de passe
        if (password.length < 8) {
            showNotification('Le mot de passe doit contenir au moins 8 caractères', true);
            return;
        }

        // Vérification de la correspondance des mots de passe
        if (password !== confirmPassword) {
            showNotification('Les mots de passe ne correspondent pas', true);
            return;
        }

        // Vérification des conditions d'utilisation
        if (!terms) {
            showNotification('Veuillez accepter les conditions d'utilisation', true);
            return;
        }

        // Simulation de l'envoi du formulaire
        // Remplacer par l'appel API réel
        showNotification('Inscription en cours...');
        
        // Simulation d'une requête API
        setTimeout(() => {
            // Redirection vers la page de connexion après inscription réussie
            // window.location.href = 'buyer-login.html';
            showNotification('Inscription réussie ! Redirection...');
        }, 2000);
    });
});