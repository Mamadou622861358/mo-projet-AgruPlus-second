document.addEventListener('DOMContentLoaded', () => {
    // Éléments DOM
    const searchInput = document.getElementById('faq-search');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const faqGroups = document.querySelectorAll('.faq-group');
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Gestion de la recherche
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();

            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });

        // Masquer les groupes vides
        faqGroups.forEach(group => {
            const visibleItems = group.querySelectorAll('.faq-item[style="display: block"]');
            group.style.display = visibleItems.length > 0 ? 'block' : 'none';
        });
    });

    // Gestion des catégories
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Mise à jour des boutons actifs
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.dataset.category;

            // Affichage des groupes correspondants
            faqGroups.forEach(group => {
                if (category === 'all' || group.dataset.category === category) {
                    group.style.display = 'block';
                } else {
                    group.style.display = 'none';
                }
            });
        });
    });

    // Gestion de l'accordéon des questions
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = answer.classList.contains('show');

            // Fermer toutes les réponses ouvertes
            document.querySelectorAll('.faq-answer').forEach(a => {
                a.classList.remove('show');
                a.previousElementSibling.classList.remove('active');
            });

            // Ouvrir/fermer la réponse cliquée
            if (!isOpen) {
                answer.classList.add('show');
                question.classList.add('active');
            }
        });
    });

    // Animation smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Gestion des notifications
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => notification.classList.add('show'), 100);

        // Suppression automatique
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Gestion du formulaire de newsletter
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            // Simulation d'envoi d'email
            setTimeout(() => {
                showNotification('Inscription à la newsletter réussie !', 'success');
                emailInput.value = '';
            }, 1000);
        });
    }

    // Gestion du support
    const supportBtn = document.querySelector('.support-btn');
    if (supportBtn) {
        supportBtn.addEventListener('click', (e) => {
            // Tracking de l'événement (à implémenter avec votre système d'analytics)
            console.log('Support button clicked');
        });
    }
});