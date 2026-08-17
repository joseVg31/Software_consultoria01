// Selector de diagnóstico + filtro de casos de uso (funcionalidad exclusiva de Soluciones)

// --- Diagnóstico interactivo ---
const diagButtons = document.querySelectorAll('.diag-btn');
const diagResults = document.querySelectorAll('.diag-result');

diagButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.target;

        diagButtons.forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');

        diagResults.forEach(r => r.classList.remove('is-visible'));
        const result = document.querySelector(`.diag-result[data-result="${target}"]`);
        if (result) {
            result.classList.add('is-visible');
            setTimeout(() => {
                result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 150);
        }
    });
});

// --- Filtro por industria ---
const filterTags = document.querySelectorAll('.filter-tag');
const usecaseItems = document.querySelectorAll('.usecase-item');

filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
        filterTags.forEach(t => t.classList.remove('is-active'));
        tag.classList.add('is-active');

        const filter = tag.dataset.filter;

        usecaseItems.forEach(item => {
            const matches = filter === 'all' || item.dataset.industry === filter;
            item.classList.toggle('is-hidden', !matches);
        });
    });
});