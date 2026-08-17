// Efecto de inclinación 3D optimizado con requestAnimationFrame
let tiltTicking = false;
let tiltTargetCard = null;
let tiltX = 0;
let tiltY = 0;

function applyTilt() {
    if (tiltTargetCard) {
        const rect = tiltTargetCard.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((tiltY - centerY) / centerY) * -1.5;
        const rotateY = ((tiltX - centerX) / centerX) * 1.5;
        tiltTargetCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }
    tiltTicking = false;
}

document.querySelectorAll('.news-preview-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        tiltX = e.clientX - rect.left;
        tiltY = e.clientY - rect.top;
        tiltTargetCard = card;

        if (!tiltTicking) {
            tiltTicking = true;
            requestAnimationFrame(applyTilt);
        }
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        tiltTargetCard = null;
    });
});