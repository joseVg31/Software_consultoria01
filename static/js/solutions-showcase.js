// Lista interactiva de Soluciones: cambia el panel solo con el mouse (sin autoplay)
const solList = document.querySelectorAll('.sol-list-item');
const solPanelImgs = document.querySelectorAll('.sol-panel-img');
const solProgressBars = document.querySelectorAll('.sol-panel-progress-bar-fill');

function activateSolItem(index) {
    solList.forEach((item, i) => item.classList.toggle('is-active', i === index));
    solPanelImgs.forEach((img, i) => img.classList.toggle('is-active', i === index));
    solProgressBars.forEach((bar, i) => bar.classList.toggle('is-active', i === index));
}

if (solList.length > 0) {
    solList.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            activateSolItem(index);
        });
    });

    activateSolItem(0);
}