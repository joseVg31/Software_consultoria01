// Carrusel simple de testimonios
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
const testimonialPrev = document.getElementById('testimonial-prev');
const testimonialNext = document.getElementById('testimonial-next');

let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? 'block' : 'none';
    });
    testimonialDots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    currentTestimonial = index;
}

if (testimonialCards.length > 0) {
    showTestimonial(0);

    if (testimonialPrev) {
        testimonialPrev.addEventListener('click', () => {
            const newIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
            showTestimonial(newIndex);
        });
    }
    if (testimonialNext) {
        testimonialNext.addEventListener('click', () => {
            const newIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(newIndex);
        });
    }
    testimonialDots.forEach((dot, i) => {
        dot.addEventListener('click', () => showTestimonial(i));
    });
}