// Validación y envío real del formulario de contacto
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');
const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

if (form) {
    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const nombres = form.querySelector('input[placeholder="Nombres *"]').value.trim();
        const apellidos = form.querySelector('input[placeholder="Apellidos"]').value.trim();
        const empresa = form.querySelector('input[placeholder="Empresa (opcional)"]').value.trim();
        const cargo = form.querySelector('input[placeholder="Cargo"]').value.trim();
        const correo = form.querySelector('input[type="email"]').value.trim();
        const telefono = form.querySelector('input[placeholder="Teléfono *"]').value.trim();
        const mensaje = form.querySelector('textarea').value.trim();

        if (!nombres || !telefono) {
            alert('Por favor completa los campos obligatorios: Nombres y Teléfono.');
            return;
        }

        if (errorMsg) errorMsg.classList.add('hidden');
        if (successMsg) successMsg.classList.add('hidden');

        const originalText = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Enviando...';
        }

        try {
            const res = await fetch('/api/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombres, apellidos, empresa, cargo, correo, telefono, mensaje })
            });
            const data = await res.json();

            if (data.ok) {
                form.reset();
                if (successMsg) {
                    successMsg.classList.remove('hidden');
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                if (errorMsg) {
                    errorMsg.textContent = data.error || 'No se pudo enviar el mensaje. Intenta de nuevo.';
                    errorMsg.classList.remove('hidden');
                }
            }
        } catch (err) {
            if (errorMsg) {
                errorMsg.textContent = 'Error de conexión. Verifica tu internet e intenta de nuevo.';
                errorMsg.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }
    });
}