// Tabs interactivos de Misión / Visión / Valores
const mvTabs = document.querySelectorAll('.mv-tab-btn');
const mvPanels = document.querySelectorAll('.mv-tab-panel');

mvTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;

        mvTabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        mvPanels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === target));
    });
});