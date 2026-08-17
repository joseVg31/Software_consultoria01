// Configurador de paquete + calculadora de impacto (Soluciones)

const SOLUTIONS_DATA = {
    automatizacion: "Automatización de Procesos",
    transformacion: "Transformación Digital",
    seguridad: "Seguridad Informática",
    integraciones: "Integraciones a Medida",
    datos: "Análisis de Datos",
    soporte: "Soporte Continuo"
};

const configOptions = document.querySelectorAll('.config-option');
const summaryList = document.getElementById('config-summary-list');
const summaryEmpty = document.getElementById('config-summary-empty');
const summaryCounter = document.getElementById('config-counter');
const summaryCta = document.getElementById('config-cta');

let selected = new Set();

function renderSummary() {
    if (!summaryList) return;

    summaryCounter.textContent = selected.size;
    summaryCounter.classList.add('is-bump');
    setTimeout(() => summaryCounter.classList.remove('is-bump'), 300);

    if (selected.size === 0) {
        summaryList.innerHTML = '';
        summaryEmpty.style.display = 'block';
        summaryCta.classList.add('opacity-40', 'pointer-events-none');
        return;
    }

    summaryEmpty.style.display = 'none';
    summaryCta.classList.remove('opacity-40', 'pointer-events-none');

    summaryList.innerHTML = Array.from(selected).map(key => `
        <li class="config-summary-item flex items-center gap-2 text-sm">
            <svg class="text-cyan light:text-primary shrink-0" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            ${SOLUTIONS_DATA[key]}
        </li>
    `).join('');
}

configOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        const key = opt.dataset.key;
        const isChecked = opt.classList.contains('is-checked');

        if (isChecked) {
            opt.classList.remove('is-checked');
            selected.delete(key);
        } else {
            opt.classList.add('is-checked');
            selected.add(key);
        }
        renderSummary();
    });
});

renderSummary();

// --- Calculadora de impacto ---
const impactSlider = document.getElementById('impact-slider');
const impactHoursLabel = document.getElementById('impact-hours-label');
const impactSavedHours = document.getElementById('impact-saved-hours');
const impactSavedDays = document.getElementById('impact-saved-days');

function updateImpact() {
    if (!impactSlider) return;
    const hours = parseInt(impactSlider.value, 10);
    impactHoursLabel.textContent = hours;

    const savedPerWeek = hours * 0.6;
    const savedPerMonth = Math.round(savedPerWeek * 4.3);
    const workdaysEquivalent = Math.round(savedPerMonth / 8);

    impactSavedHours.textContent = savedPerMonth;
    impactSavedDays.textContent = workdaysEquivalent;
}

if (impactSlider) {
    impactSlider.addEventListener('input', updateImpact);
    updateImpact();
}