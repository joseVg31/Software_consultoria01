// Widget de chat con IA (Groq)
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatWindow = document.getElementById('chat-window');
const chatIconOpen = document.getElementById('chat-icon-open');
const chatIconClose = document.getElementById('chat-icon-close');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

let historial = [];
let chatAbierto = false;
let saludoMostrado = false;

const saludos = {
    ES: '¡Hola! 👋 Soy el asistente virtual de NovaByte. ¿En qué puedo ayudarte hoy?',
    EN: "Hi! 👋 I'm NovaByte's virtual assistant. How can I help you today?"
};

function getCurrentLang() {
    const el = document.getElementById('lang-current');
    return el ? el.textContent.trim() : 'ES';
}

function addBubble(text, role) {
    const isUser = role === 'user';
    const wrapper = document.createElement('div');
    wrapper.className = `chat-bubble flex ${isUser ? 'justify-end' : 'justify-start'}`;

    const bubble = document.createElement('div');
    bubble.className = isUser
        ? 'max-w-[80%] bg-primary text-white text-sm rounded-2xl rounded-br-sm px-4 py-2'
        : 'max-w-[80%] bg-white/5 light:bg-silver-light/50 text-silver-light light:text-navy text-sm rounded-2xl rounded-bl-sm px-4 py-2';
    bubble.textContent = text;

    wrapper.appendChild(bubble);
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return wrapper;
}

function addTypingIndicator() {
    const wrapper = document.createElement('div');
    wrapper.id = 'chat-typing-indicator';
    wrapper.className = 'chat-bubble flex justify-start';
    wrapper.innerHTML = `
        <div class="bg-white/5 light:bg-silver-light/50 rounded-2xl rounded-bl-sm px-4 py-3 chat-typing flex gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-silver light:bg-navy/50 inline-block"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-silver light:bg-navy/50 inline-block"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-silver light:bg-navy/50 inline-block"></span>
        </div>`;
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const el = document.getElementById('chat-typing-indicator');
    if (el) el.remove();
}

function openChat() {
    chatWindow.classList.add('chat-visible');
    chatIconOpen.classList.add('hidden');
    chatIconClose.classList.remove('hidden');
    chatAbierto = true;

    if (!saludoMostrado) {
        saludoMostrado = true;
        const lang = getCurrentLang();
        addBubble(saludos[lang] || saludos.ES, 'assistant');
    }
    chatInput.focus();
}

function closeChat() {
    chatWindow.classList.remove('chat-visible');
    chatIconOpen.classList.remove('hidden');
    chatIconClose.classList.add('hidden');
    chatAbierto = false;
}

if (chatToggleBtn) {
    chatToggleBtn.addEventListener('click', () => {
        chatAbierto ? closeChat() : openChat();
    });
}

if (chatForm) {
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const texto = chatInput.value.trim();
        if (!texto) return;

        addBubble(texto, 'user');
        historial.push({ role: 'user', content: texto });
        chatInput.value = '';
        chatInput.disabled = true;

        addTypingIndicator();

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mensajes: historial })
            });
            const data = await res.json();

            removeTypingIndicator();

            if (data.ok) {
                addBubble(data.respuesta, 'assistant');
                historial.push({ role: 'assistant', content: data.respuesta });
            } else {
                addBubble('Lo siento, hubo un problema. Intenta de nuevo en un momento.', 'assistant');
            }
        } catch (err) {
            removeTypingIndicator();
            addBubble('Error de conexión. Verifica tu internet.', 'assistant');
        } finally {
            chatInput.disabled = false;
            chatInput.focus();
        }
    });
}