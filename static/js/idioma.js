// Selector de idioma (móvil y PC) sincronizados, con animación y traducción real
const labels = {
    ES: { ES: 'Español', EN: 'Inglés' },
    EN: { ES: 'Spanish', EN: 'English' }
};

const LANG_STORAGE_KEY = 'novabyte-lang';

function getStoredLang() {
    try { return localStorage.getItem(LANG_STORAGE_KEY) || 'ES'; } catch (e) { return 'ES'; }
}

let currentLang = getStoredLang();

const selectors = [
    { btn: document.getElementById('lang-btn'), menu: document.getElementById('lang-menu'), current: document.getElementById('lang-current'), options: document.querySelectorAll('.lang-option') },
    { btn: document.getElementById('lang-btn-desktop'), menu: document.getElementById('lang-menu-desktop'), current: document.querySelector('.lang-current-desktop'), options: document.querySelectorAll('.lang-option-desktop') }
];

function applyTranslations() {
    const dict = translations[currentLang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    document.documentElement.lang = currentLang.toLowerCase();
}

function renderAll() {
    selectors.forEach(s => {
        if (!s.btn) return;
        s.options.forEach(option => {
            const code = option.dataset.lang;
            option.textContent = labels[currentLang][code];
            option.classList.toggle('text-cyan', code === currentLang);
            option.classList.toggle('text-silver-light', code !== currentLang);
            option.classList.toggle('light:text-navy', code !== currentLang);
        });
        if (s.current) s.current.textContent = currentLang;
    });
    applyTranslations();
}

function openLangMenu(menu) {
    menu.classList.remove('hidden');
    requestAnimationFrame(() => {
        menu.classList.remove('lang-menu-hidden');
        menu.classList.add('lang-menu-visible');
    });
}

function closeLangMenu(menu) {
    menu.classList.remove('lang-menu-visible');
    menu.classList.add('lang-menu-hidden');
    setTimeout(() => {
        menu.classList.add('hidden');
    }, 200);
}

selectors.forEach(s => {
    if (!s.btn || !s.menu) return;

    s.menu.classList.add('lang-menu-hidden');

    s.btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = s.menu.classList.contains('lang-menu-visible');

        selectors.forEach(other => {
            if (other.menu !== s.menu && other.menu.classList.contains('lang-menu-visible')) {
                closeLangMenu(other.menu);
            }
        });

        isOpen ? closeLangMenu(s.menu) : openLangMenu(s.menu);
    });

    s.options.forEach(option => {
        option.addEventListener('click', () => {
            currentLang = option.dataset.lang;
            try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (e) {}
            renderAll();
            closeLangMenu(s.menu);
        });
    });
});

document.addEventListener('click', (e) => {
    selectors.forEach(s => {
        if (s.btn && s.menu && !s.btn.contains(e.target) && !s.menu.contains(e.target)) {
            if (s.menu.classList.contains('lang-menu-visible')) {
                closeLangMenu(s.menu);
            }
        }
    });
});

renderAll();