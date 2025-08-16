// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', () => {
    // Sélectionner tous les éléments nécessaires
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const profileForm = document.querySelector('.profile-form');
    const passwordForm = document.querySelector('.password-form');
    const avatarButton = document.querySelector('.btn-change-avatar');
    const profileAvatar = document.querySelector('.profile-avatar img');

    // Gérer la navigation entre les sections
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Retirer la classe active de tous les éléments
            navItems.forEach(nav => nav.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Ajouter la classe active à l'élément cliqué
            item.classList.add('active');
            
            // Afficher la section correspondante
            const targetSection = document.querySelector(`#${item.getAttribute('data-section')}`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Gérer la soumission du formulaire de profil
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simuler une sauvegarde
            const saveButton = profileForm.querySelector('.btn-save');
            const originalText = saveButton.textContent;
            
            saveButton.textContent = 'Enregistrement...';
            saveButton.disabled = true;
            
            // Simuler une requête API
            setTimeout(() => {
                saveButton.textContent = 'Enregistré !';
                
                setTimeout(() => {
                    saveButton.textContent = originalText;
                    saveButton.disabled = false;
                }, 2000);
                
                // Afficher une notification
                showNotification('Profil mis à jour avec succès !');
            }, 1500);
        });
    }

    // Gérer la soumission du formulaire de mot de passe
    if (passwordForm) {
        passwordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validation simple
            if (!currentPassword || !newPassword || !confirmPassword) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                showNotification('Les mots de passe ne correspondent pas', 'error');
                return;
            }
            
            if (newPassword.length < 8) {
                showNotification('Le mot de passe doit contenir au moins 8 caractères', 'error');
                return;
            }
            
            // Simuler le changement de mot de passe
            const saveButton = passwordForm.querySelector('.btn-save');
            const originalText = saveButton.textContent;
            
            saveButton.textContent = 'Modification...';
            saveButton.disabled = true;
            
            setTimeout(() => {
                saveButton.textContent = 'Modifié !';
                passwordForm.reset();
                
                setTimeout(() => {
                    saveButton.textContent = originalText;
                    saveButton.disabled = false;
                }, 2000);
                
                showNotification('Mot de passe modifié avec succès !');
            }, 1500);
        });
    }

    // Gérer le changement d'avatar
    if (avatarButton && profileAvatar) {
        avatarButton.addEventListener('click', () => {
            // Créer un input file invisible
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                
                if (file) {
                    // Vérifier le type et la taille du fichier
                    if (!file.type.startsWith('image/')) {
                        showNotification('Veuillez sélectionner une image', 'error');
                        return;
                    }
                    
                    if (file.size > 5 * 1024 * 1024) { // 5MB
                        showNotification('L\'image ne doit pas dépasser 5MB', 'error');
                        return;
                    }
                    
                    // Simuler le téléchargement
                    avatarButton.textContent = 'Téléchargement...';
                    avatarButton.disabled = true;
                    
                    // Lire et afficher l'image
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        profileAvatar.src = e.target.result;
                        
                        setTimeout(() => {
                            avatarButton.textContent = 'Changer la photo';
                            avatarButton.disabled = false;
                            showNotification('Photo de profil mise à jour !');
                        }, 1500);
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            fileInput.click();
        });
    }

    // Fonction utilitaire pour afficher les notifications
    function showNotification(message, type = 'success') {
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
            backgroundColor: type === 'success' ? '#4CAF50' : '#f44336',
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