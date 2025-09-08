// DOM Elements
const questionInput = document.getElementById('questionInput');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const chatArea = document.getElementById('chatArea');

// State
let isListening = false;
let recognition = null;

// Initialize Speech Recognition
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
}

// Event Listeners
sendBtn.addEventListener('click', handleSendMessage);
questionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
});

micBtn.addEventListener('click', toggleVoiceInput);

// Functions
function handleSendMessage() {
    const message = questionInput.value.trim();
    if (!message) return;

    addUserMessage(message);
    questionInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addAIMessage(response);
    }, 1000);
}

function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-bubble">
            <p>${message}</p>
            <span class="timestamp">${getCurrentTime()}</span>
        </div>
    `;
    chatArea.appendChild(messageDiv);
    scrollToBottom();
}

function addAIMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-bubble">
            <p>${message}</p>
            <span class="timestamp">${getCurrentTime()}</span>
            <div class="answer-actions" style="margin-top: 1rem;">
                <button class="action-btn" onclick="explainStepByStep()">
                    <i class="fas fa-list-ol"></i>
                    Explain Step by Step
                </button>
                <button class="action-btn" onclick="giveExample()">
                    <i class="fas fa-lightbulb"></i>
                    Give Example
                </button>
                <button class="action-btn" onclick="simplifyAnswer()">
                    <i class="fas fa-compress-alt"></i>
                    Simplify
                </button>
            </div>
        </div>
    `;
    chatArea.appendChild(messageDiv);
    scrollToBottom();
}

function generateAIResponse(question) {
    const responses = [
        "Great question! Let me help you understand this concept better.",
        "I can definitely help you with that. Here's what you need to know:",
        "That's an interesting topic! Let me break it down for you.",
        "Excellent question! This is a fundamental concept that's important to understand."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function toggleVoiceInput() {
    if (!recognition) {
        alert('Speech recognition is not supported in your browser.');
        return;
    }

    if (isListening) {
        recognition.stop();
        micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        isListening = false;
    } else {
        recognition.start();
        micBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        isListening = true;
    }
}

if (recognition) {
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        questionInput.value = transcript;
        micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        isListening = false;
    };

    recognition.onerror = () => {
        micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        isListening = false;
    };
}

function explainStepByStep() {
    addAIMessage("Here's a detailed step-by-step explanation:\n\n1. First, let's identify the key components\n2. Next, we'll break down the process\n3. Then we'll work through each step\n4. Finally, we'll verify our understanding");
}

function giveExample() {
    addAIMessage("Let me give you a practical example to illustrate this concept better. This will help you see how it works in real situations.");
}

function simplifyAnswer() {
    addAIMessage("Let me explain this in simpler terms: Think of it as a basic pattern that we can follow step by step. The key is to take it one piece at a time!");
}

function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
    chatArea.scrollTop = chatArea.scrollHeight;
}

// Logout Modal Functions
function showLogoutModal() {
    const modal = document.getElementById('logoutModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function hideLogoutModal() {
    const modal = document.getElementById('logoutModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function confirmLogout() {
    // Simulate logout process
    alert('Logged out successfully!');
    hideLogoutModal();
    window.location.href = 'login.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Focus on input
    if (questionInput) {
        questionInput.focus();
    }
    
    // Check for selected subject from subjects page
    const selectedSubject = localStorage.getItem('selectedSubject');
    if (selectedSubject) {
        const welcomeMessage = `Great! I'm ready to help you with ${selectedSubject}. What would you like to learn?`;
        setTimeout(() => {
            addAIMessage(welcomeMessage);
        }, 500);
        localStorage.removeItem('selectedSubject');
    }
});