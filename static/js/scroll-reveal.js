// Scroll-reveal genérico: cualquier elemento con la clase .reveal-on-scroll
// aparece con fade-in + deslizamiento cuando entra en pantalla
const revealItems = document.querySelectorAll('.reveal-on-scroll');

if (revealItems.length > 0) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealItems.forEach(item => item.classList.add('reveal-visible'));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach((item, index) => {
            item.style.transitionDelay = `${(index % 6) * 80}ms`;
            observer.observe(item);
        });
    }
}