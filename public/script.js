document.addEventListener('DOMContentLoaded', () => {
  const chatToggle = document.getElementById('chat-toggle');
  const chatContainer = document.getElementById('chat-container');
  const closeChat = document.getElementById('close-chat');
  let isFirstOpen = true;

  chatToggle.addEventListener('click', () => {
    chatContainer.classList.toggle('hidden');
    if (!chatContainer.classList.contains('hidden')) {
      document.getElementById('user-input').focus();

      if (isFirstOpen) {
        appendMessage('bot', 'Halo! 👋 Selamat datang di SMK Skye Digipreneur. Ada yang bisa saya bantu?');
        isFirstOpen = false;
      }
    }
  });

  closeChat.addEventListener('click', () => {
    chatContainer.classList.add('hidden');
  });

  const form = document.getElementById('chat-form');
  const input = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendMessage('user', userMessage);
    input.value = '';

    const botMessageElement = appendMessage('bot', 'Thinking...');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation: [{ role: 'user', text: userMessage }] })
      });
      const data = await response.json();

      if (response.ok && data.result) {
        botMessageElement.innerHTML = formatText(data.result);
      } else {
        botMessageElement.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      botMessageElement.textContent = 'Failed to get response from server.';
    }
  });
  function formatText(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>')             // Italic
      .replace(/^\* /gm, '• ')                          // Bullet points
      .replace(/\n/g, '<br>');                          // Newlines
  }

  function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.classList.add('message', sender);
    
    if (sender === 'bot') msg.innerHTML = formatText(text);
    else msg.textContent = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg;
  }

  const slides = document.querySelectorAll('.slider-content');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  let currentSlide = 0;

  function changeSlide(direction) {
    slides[currentSlide].classList.remove('active');
    
    if (direction === 'next') {
      currentSlide = (currentSlide + 1) % slides.length;
    } else {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    }
    
    slides[currentSlide].classList.add('active');
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      changeSlide('prev');
    });

    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      changeSlide('next');
    });
  }
});
