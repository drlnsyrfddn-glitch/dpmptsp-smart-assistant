document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const emptyState = document.getElementById('empty-state');

    // Fungsi untuk merapikan teks Markdown sederhana
    const formatText = (text) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') // Ubah **teks** jadi <b>teks</b>
            .replace(/\n/g, '<br>');               // Ubah Enter jadi <br>
    };

    const appendMessage = (role, text) => {
        if (emptyState) emptyState.style.display = 'none';

        const bubble = document.createElement('div');
        bubble.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`;

        bubble.innerHTML = `
            <div class="flex flex-col ${role === 'user' ? 'items-end' : 'items-start'} max-w-[85%]">
                <span class="text-[9px] font-bold text-slate-400 mb-1 uppercase tracking-widest">${role === 'user' ? 'ANDA' : 'ASSISTANT'}</span>
                <div class="${role === 'user' ? 'bg-[#3341B2] text-white' : 'bg-[#f0f4f9] text-slate-800 border border-slate-100'} 
                    px-5 py-3 rounded-2xl shadow-sm text-sm leading-relaxed bot-message-content">
                    ${formatText(text)}
                </div>
            </div>
        `;
        
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return bubble;
    };

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;

        appendMessage('user', message);
        chatInput.value = '';

        const loadingBubble = appendMessage('bot', 'Sedang memproses...');
        const loadingText = loadingBubble.querySelector('.bot-message-content');

        try {
            const response = await fetch('/generate-text', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: message })
            });
            const data = await response.json();
            loadingText.innerHTML = formatText(data.result); // Gunakan innerHTML agar tag <b> dan <br> berfungsi
        } catch (error) {
            loadingText.textContent = "Koneksi terputus.";
        }
    });
});