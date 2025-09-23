const chatLog = document.getElementById('chat-log');
const userInput = document.getElementById('user-input');

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Display user's message
    displayMessage('user', message);

    // Call your API to get chatbot's response
    getChatbotResponse(message);

    // Clear user input
    userInput.value = '';
}

function displayMessage(sender, message) {
    const messageElement = document.createElement('div');
    
    // Apply correct classes
    if (sender === 'user') {
        messageElement.classList.add('message', 'user-message');
    } else {
        messageElement.classList.add('message', 'bot-message');
    }

    // Add the icon
    const iconElement = document.createElement('div');
    iconElement.classList.add('icon');

    // Add the text
    const textElement = document.createElement('div');
    textElement.classList.add('text');
    textElement.innerText = message;

    // Append children
    messageElement.appendChild(iconElement);
    messageElement.appendChild(textElement);

    // Add to chat log
    chatLog.appendChild(messageElement);

    // Scroll to bottom
    chatLog.scrollTop = chatLog.scrollHeight;
}

function getChatbotResponse(userMessage) {
    fetch('/getChatbotResponse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userMessage }),
    })
    .then(response => response.json())
    .then(data => {
        displayMessage('bot', data.chatbotResponse);
    })
    .catch(error => console.error('Error:', error));
}

// Send on Enter key
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Clear button functionality
function clearChat() {
    chatLog.innerHTML = `
        <div class="message bot-message">
            <div class="icon"></div>
            <div class="text">Hello! I’m DevChat. Ask me anything about programming.</div>
        </div>
    `;
}
