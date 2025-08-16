document.addEventListener('DOMContentLoaded', () => {
    // Éléments DOM
    const filterButtons = document.querySelectorAll('.category-btn');
    const partnerCards = document.querySelectorAll('.partner-card');
    const partnerForm = document.getElementById('partner-contact-form');
    const testimonialSlider = document.querySelector('.testimonials-slider');

    // Gestion des filtres
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Mise à jour des boutons actifs
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.category;

            // Filtrage des partenaires
            partnerCards.forEach(card => {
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

    partnerCards.forEach(card => {
        observer.observe(card);
    });

    // Gestion du formulaire de contact
    if (partnerForm) {
        partnerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Récupération des données du formulaire
            const formData = new FormData(partnerForm);
            const contactData = {
                company: formData.get('company'),
                email: formData.get('email'),
                partnershipType: formData.get('partnershipType'),
                message: formData.get('message')
            };

            // Simulation d'envoi au serveur
            showLoadingState();
            setTimeout(() => {
                hideLoadingState();
                showSuccessMessage();
                partnerForm.reset();
            }, 1500);
        });
    }

    // Gestion de l'état de chargement
    function showLoadingState() {
        const submitBtn = partnerForm.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
    }

    function hideLoadingState() {
        const submitBtn = partnerForm.querySelector('.submit-btn');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer';
    }

    // Affichage des messages de succès
    function showSuccessMessage() {
        const notification = document.createElement('div');
        notification.className = 'notification success';
        notification.textContent = 'Votre message a été envoyé avec succès !';

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => notification.classList.add('show'), 100);

        // Suppression automatique
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Gestion du slider de témoignages
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? '1' : '0';
            slide.style.transform = i === index ? 'translateX(0)' : 'translateX(100%)';
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Démarrage du slider automatique
    if (slides.length > 1) {
        showSlide(0);
        setInterval(nextSlide, 5000);
    }

    // Animation des cartes au survol
    partnerCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Lazy loading des images
    const images = document.querySelectorAll('.partner-logo img');
    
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