document.addEventListener('DOMContentLoaded', () => {
    // Éléments DOM
    const filterButtons = document.querySelectorAll('.filter-btn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialForm = document.getElementById('testimonial-form');

    // Gestion des filtres
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Mise à jour des boutons actifs
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            // Filtrage des témoignages
            testimonialCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    // Animation de fade in
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Animation au défilement
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }

    const observer = new IntersectionObserver(handleIntersection, {
        threshold: 0.1
    });

    testimonialCards.forEach(card => {
        observer.observe(card);
    });

    // Gestion du formulaire
    if (testimonialForm) {
        testimonialForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Récupération des données du formulaire
            const formData = new FormData(testimonialForm);
            const testimonialData = {
                name: formData.get('name'),
                role: formData.get('role'),
                text: formData.get('text'),
                rating: formData.get('rating')
            };

            // Simulation d'envoi au serveur
            showLoadingState();
            setTimeout(() => {
                hideLoadingState();
                showSuccessMessage();
                testimonialForm.reset();
            }, 1500);
        });
    }

    // Gestion de l'état de chargement
    function showLoadingState() {
        const submitBtn = testimonialForm.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
    }

    function hideLoadingState() {
        const submitBtn = testimonialForm.querySelector('.submit-btn');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Partager mon témoignage';
    }

    // Affichage des messages de succès
    function showSuccessMessage() {
        const notification = document.createElement('div');
        notification.className = 'notification success';
        notification.textContent = 'Merci pour votre témoignage !';

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => notification.classList.add('show'), 100);

        // Suppression automatique
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Système de notation dynamique
    const ratingInputs = document.querySelectorAll('.rating-input input');
    const ratingLabels = document.querySelectorAll('.rating-input label');

    ratingInputs.forEach((input, index) => {
        input.addEventListener('change', () => {
            const rating = input.value;
            updateRatingDisplay(rating);
        });
    });

    function updateRatingDisplay(rating) {
        ratingLabels.forEach((label, index) => {
            if (index < rating) {
                label.style.color = '#ffd700';
            } else {
                label.style.color = '#ddd';
            }
        });
    }

    // Animation des cartes au survol
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Lazy loading des images
    const images = document.querySelectorAll('.testimonial-image img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });
});