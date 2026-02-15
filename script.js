document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    const API_URL = 'http://localhost:3000/api/chat';

    chatForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const text = userInput.value.trim();
        if (!text) return;

        appendMessage('user', text);
        userInput.value = '';

        const botMessageElement = appendMessage('bot', 'Thinking...');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    conversation: [
                        { role: 'user', text: text }
                    ]
                })
            });

            const data = await response.json();
            if (response.ok && data.result) {
                botMessageElement.textContent = data.result;
            } else {
                botMessageElement.textContent = 'Sorry, no response received.';
                console.error('Server Error:', data.error || 'Unknown error');
            }

        } catch (error) {
            botMessageElement.textContent = 'Failed to get response from server.';
            console.error('Network Error:', error);
        }
    });

    function appendMessage(role, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        messageDiv.textContent = text;
        chatBox.appendChild(messageDiv);
        return messageDiv;
    }
});