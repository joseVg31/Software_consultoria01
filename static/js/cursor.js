// Cursor personalizado: punto + anillo 100% pegados + estela larga que se desvanece
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

const canUseCustomCursor =
    window.matchMedia('(pointer: fine)').matches &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (dot && ring && canUseCustomCursor) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    // Estela: puntitos encadenados, cada uno más chico y transparente
    const TRAIL_LENGTH = 14;
    const trail = [];
    for (let i = 0; i < TRAIL_LENGTH; i++) {
        const el = document.createElement('div');
        el.className = 'custom-cursor-trail';
        const scale = 1 - i / TRAIL_LENGTH;
        el.style.width = `${4 * scale}px`;
        el.style.height = `${4 * scale}px`;
        document.body.appendChild(el);
        trail.push({ el, x: mouseX, y: mouseY });
    }

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Punto y anillo van exactos a la posición del mouse, sin retraso
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        ring.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    function animate() {
        // Cada punto de la estela persigue al anterior; más lento = cola más larga
        let prevX = mouseX;
        let prevY = mouseY;
        trail.forEach((point, i) => {
            point.x += (prevX - point.x) * 0.35;
            point.y += (prevY - point.y) * 0.35;
            point.el.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
            point.el.style.opacity = (1 - i / TRAIL_LENGTH) * 0.5;
            prevX = point.x;
            prevY = point.y;
        });

        requestAnimationFrame(animate);
    }
    animate();

    document.querySelectorAll('a, button, .menu-link').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
}