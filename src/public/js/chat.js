document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const sendButton = document.getElementById('send-button');

    const GF_NAME = 'Girl';

    // Set current time on the default greeting timestamp
    const defaultTimestamp = document.querySelector('#chat-messages .timestamp');
    if (defaultTimestamp) {
        defaultTimestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    chatInput.focus();

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;

        appendMessage('You', userMessage, 'user-message');
        chatInput.value = '';
        setLoading(true);
        const typingEl = appendTyping();

        try {
            const response = await sendMessageToAI(userMessage);
            typingEl.remove();
            appendMessage(GF_NAME, response, 'ai-message');
        } catch (error) {
            typingEl.remove();
            appendMessage('Error', error.message, 'error-message');
        } finally {
            setLoading(false);
            chatInput.focus();
        }
    });

    function setLoading(isLoading) {
        chatInput.disabled = isLoading;
        sendButton.disabled = isLoading;
    }

    function appendTyping() {
        const el = document.createElement('div');
        el.classList.add('message', 'typing-indicator');
        el.innerHTML = '<div class="bubble"><span></span><span></span><span></span></div>';
        chatMessages.appendChild(el);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return el;
    }

    function appendMessage(sender, message, className) {
        const el = document.createElement('div');
        el.classList.add('message', className);
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        el.innerHTML = `
            <div class="sender-label">${sender}</div>
            <div class="bubble">${message}<span class="timestamp">${now}</span></div>
        `;
        chatMessages.appendChild(el);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function sendMessageToAI(message) {
        const response = await fetch('/api/chat/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || `Server error: ${response.status}`);
        }
        return data.response;
    }
});
