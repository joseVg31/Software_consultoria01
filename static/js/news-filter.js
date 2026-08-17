// Filtro de noticias por categoría + formulario de suscripción (frontend)
const newsFilterTags = document.querySelectorAll('.news-filter-tag');
const newsGridCards = document.querySelectorAll('.news-grid-card');

newsFilterTags.forEach(tag => {
    tag.addEventListener('click', () => {
        newsFilterTags.forEach(t => t.classList.remove('is-active'));
        tag.classList.add('is-active');

        const filter = tag.dataset.filter;
        newsGridCards.forEach(card => {
            const matches = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('is-hidden', !matches);
        });
    });
});

// Suscripción (solo frontend por ahora — conectar a backend cuando exista endpoint)
const newsletterForm = document.getElementById('newsletter-form');
const newsletterSuccess = document.getElementById('newsletter-success');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input[type="email"]');
        if (!input.value.trim()) return;

        newsletterForm.reset();
        if (newsletterSuccess) {
            newsletterSuccess.classList.add('is-visible');
        }
    });
}