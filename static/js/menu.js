// Menú desplegable — funciona con el botón de móvil y el de PC, con animación
const mobileMenu = document.getElementById('mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');
const menuBtnMobile = document.getElementById('menu-btn-mobile');
const menuBtnDesktop = document.getElementById('menu-btn-desktop');

let closeTimeout = null;

function setIcons(symbol, label) {
    document.querySelectorAll('.menu-icon').forEach(el => el.textContent = symbol);
    document.querySelectorAll('.menu-label').forEach(el => el.textContent = label);
}

function openMenu() {
    clearTimeout(closeTimeout);
    mobileMenu.classList.remove('hidden');
    menuOverlay.classList.remove('hidden');
    requestAnimationFrame(() => {
        mobileMenu.classList.add('menu-visible');
    });
    setIcons('✕', 'CERRAR');
}

function closeMenu() {
    mobileMenu.classList.remove('menu-visible');
    menuOverlay.classList.add('hidden');
    setIcons('☰', 'MENU');
    closeTimeout = setTimeout(() => {
        mobileMenu.classList.add('hidden');
    }, 250);
}

function toggleMenu() {
    const isOpen = mobileMenu.classList.contains('menu-visible');
    isOpen ? closeMenu() : openMenu();
}

if (menuBtnMobile) menuBtnMobile.addEventListener('click', toggleMenu);
if (menuBtnDesktop) menuBtnDesktop.addEventListener('click', toggleMenu);

if (menuOverlay) {
    menuOverlay.addEventListener('click', closeMenu);
}

document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', closeMenu);
});