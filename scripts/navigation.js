// Fonction pour rediriger vers la page appropriée en fonction du type d'utilisateur
function redirectToUserTypePage(userType, action) {
    const pages = {
        farmer: {
            login: 'login.html',
            register: 'register.html'
        },
        buyer: {
            login: 'buyer-login.html',
            register: 'buyer-register.html'
        }
    };

    window.location.href = pages[userType][action];
}

// Fonction pour obtenir le type d'utilisateur actuel
function getCurrentUserType() {
    const activeButton = document.querySelector('.type-btn.active');
    return activeButton ? activeButton.getAttribute('data-type') : 'farmer';
}

// Ajouter des écouteurs d'événements pour les liens de navigation
document.addEventListener('DOMContentLoaded', () => {
    // Pour les liens de création de compte
    const registerLinks = document.querySelectorAll('.btn-register');
    registerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const userType = getCurrentUserType();
            redirectToUserTypePage(userType, 'register');
        });
    });

    // Pour les liens de connexion
    const loginLinks = document.querySelectorAll('.btn-login-link');
    loginLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const userType = getCurrentUserType();
            redirectToUserTypePage(userType, 'login');
        });
    });
});