// Toggle de modo oscuro/claro — oscuro es el default, con animación de giro
const STORAGE_KEY = 'novabyte-theme';
const html = document.documentElement;

function getTheme() {
    try { return localStorage.getItem(STORAGE_KEY) || 'dark'; } catch (e) { return 'dark'; }
}

function applyTheme(theme) {
    html.classList.toggle('light', theme === 'light');
    document.querySelectorAll('.theme-icon-sun').forEach(el => el.classList.toggle('hidden', theme !== 'light'));
    document.querySelectorAll('.theme-icon-moon').forEach(el => el.classList.toggle('hidden', theme === 'light'));
    window.dispatchEvent(new CustomEvent('novabyte-theme-change'));
}

let currentTheme = getTheme();
applyTheme(currentTheme);

document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion) {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            try { localStorage.setItem(STORAGE_KEY, currentTheme); } catch (e) {}
            applyTheme(currentTheme);
            return;
        }

        document.querySelectorAll('.theme-toggle').forEach(b => b.classList.add('is-spinning'));

        setTimeout(() => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            try { localStorage.setItem(STORAGE_KEY, currentTheme); } catch (e) {}
            applyTheme(currentTheme);

            setTimeout(() => {
                document.querySelectorAll('.theme-toggle').forEach(b => b.classList.remove('is-spinning'));
            }, 50);
        }, 200);
    });
});