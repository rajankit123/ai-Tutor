// DOM Elements
const questionInput = document.getElementById('questionInput');
const submitBtn = document.getElementById('submitBtn');
const micBtn = document.getElementById('micBtn');
const chatContainer = document.getElementById('chatContainer');
const categories = document.querySelectorAll('.category');
const historyItems = document.querySelectorAll('.history-item');
const footerLinks = document.querySelectorAll('.footer-link');

// State
let currentSubject = 'math';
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
submitBtn.addEventListener('click', handleSubmitQuestion);
questionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmitQuestion();
    }
});

micBtn.addEventListener('click', toggleVoiceInput);

categories.forEach(category => {
    category.addEventListener('click', () => selectCategory(category));
});

historyItems.forEach(item => {
    item.addEventListener('click', () => loadHistoryQuestion(item));
});

footerLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveFooterLink(link);
    });
});

// Functions
function handleSubmitQuestion() {
    const question = questionInput.value.trim();
    if (!question) return;

    addUserMessage(question);
    questionInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(question, currentSubject);
        addAIMessage(response);
        updatePoints(10);
    }, 1000);
}

function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
            <span class="timestamp">${getCurrentTime()}</span>
        </div>
    `;
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

function addAIMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
            <span class="timestamp">${getCurrentTime()}</span>
            <div class="message-actions">
                <button class="action-btn" onclick="explainStepByStep()">
                    <i class="fas fa-list-ol"></i>
                    Explain Step by Step
                </button>
                <button class="action-btn" onclick="giveExample()">
                    <i class="fas fa-lightbulb"></i>
                    Give an Example
                </button>
                <button class="action-btn" onclick="simplifyAnswer()">
                    <i class="fas fa-compress-alt"></i>
                    Simplify
                </button>
            </div>
        </div>
    `;
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

function generateAIResponse(question, subject) {
    const responses = {
        math: [
            "Great math question! Let me break this down for you step by step.",
            "This is a fundamental concept in mathematics. Here's how to approach it:",
            "I can help you solve this mathematical problem. Let's work through it together."
        ],
        science: [
            "Excellent science question! This involves some fascinating concepts.",
            "This is a great topic in science. Let me explain the key principles:",
            "Science is amazing! Here's what you need to know about this topic:"
        ],
        english: [
            "That's a wonderful English question! Let me help you understand this better.",
            "Great question about language and literature! Here's my explanation:",
            "English can be tricky, but I'm here to help clarify this for you."
        ],
        coding: [
            "Awesome coding question! Programming is all about problem-solving.",
            "Great programming question! Let me walk you through the solution:",
            "Coding is fun! Here's how to approach this programming challenge:"
        ],
        general: [
            "That's an interesting question! Let me share what I know about this topic.",
            "Great question! Here's some helpful information:",
            "I'm happy to help with your question. Here's what you should know:"
        ]
    };
    
    const subjectResponses = responses[subject] || responses.general;
    return subjectResponses[Math.floor(Math.random() * subjectResponses.length)];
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

function selectCategory(categoryElement) {
    categories.forEach(cat => cat.classList.remove('active'));
    categoryElement.classList.add('active');
    currentSubject = categoryElement.dataset.subject;
    
    // Clear chat for new subject
    const messages = chatContainer.querySelectorAll('.message');
    messages.forEach(msg => msg.remove());
    
    // Add welcome message for the subject
    setTimeout(() => {
        const welcomeMessage = getWelcomeMessage(currentSubject);
        addAIMessage(welcomeMessage);
    }, 300);
}

function getWelcomeMessage(subject) {
    const welcomeMessages = {
        math: "Hi! I'm ready to help you with math problems. Ask me about algebra, geometry, calculus, or any math topic!",
        science: "Hello! Let's explore the wonders of science together. I can help with physics, chemistry, biology, and more!",
        english: "Welcome! I'm here to assist with grammar, literature, writing, and all things English language.",
        coding: "Hey there, future programmer! I can help you with coding concepts, debugging, and programming languages.",
        general: "Hi! I'm your AI tutor, ready to help with any questions you have. What would you like to learn today?"
    };
    return welcomeMessages[subject] || welcomeMessages.general;
}

function loadHistoryQuestion(item) {
    const question = item.querySelector('span').textContent;
    questionInput.value = question;
    questionInput.focus();
}

function setActiveFooterLink(activeLink) {
    footerLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

function explainStepByStep() {
    addAIMessage("Here's a detailed step-by-step explanation:\n\n1. First, identify what we're looking for\n2. Break down the problem into smaller parts\n3. Apply the relevant formulas or concepts\n4. Work through each step carefully\n5. Check our answer to make sure it makes sense");
}

function giveExample() {
    addAIMessage("Let me give you a practical example to illustrate this concept better. This will help you understand how to apply what we've learned in real situations.");
}

function simplifyAnswer() {
    addAIMessage("Let me explain this in simpler terms: Think of it like this - we're just finding the answer by following a simple pattern. The key is to take it one step at a time!");
}

function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function updatePoints(points) {
    const pointsElement = document.getElementById('points');
    const currentPoints = parseInt(pointsElement.textContent.replace(',', ''));
    const newPoints = currentPoints + points;
    pointsElement.textContent = newPoints.toLocaleString();
    
    // Add animation effect
    pointsElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        pointsElement.style.transform = 'scale(1)';
    }, 200);
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Add initial welcome message
    setTimeout(() => {
        addAIMessage("Welcome to AI Tutor! I'm here to help you learn and understand any topic. What would you like to explore today?");
    }, 500);
    
    // Focus on input
    questionInput.focus();
});