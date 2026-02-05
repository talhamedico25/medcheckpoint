// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChat');
const symptomBtns = document.querySelectorAll('.symptom-btn');

// State
let isTyping = false;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Auto-resize textarea
    userInput.addEventListener('input', autoResize);
    
    // Send button click
    sendBtn.addEventListener('click', sendMessage);
    
    // Enter key to send
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Clear chat
    clearChatBtn.addEventListener('click', clearChat);
    
    // Quick symptom buttons
    symptomBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const symptom = btn.dataset.symptom;
            userInput.value = symptom;
            sendMessage();
        });
    });
});

// Auto-resize textarea
function autoResize() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 100) + 'px';
}

// Send message function
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message || isTyping) return;
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
        // Simulate API call with local response (for demo)
        // In production, replace with actual API call:
        // const response = await fetch('/api/chat', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ message })
        // });
        // const data = await response.json();
        
        // Simulated response for demo
        await simulateBotResponse(message);
        
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        addMessage('Sorry, I encountered an error. Please try again.', 'bot');
    }
}

// Simulate bot response (replace with actual API)
async function simulateBotResponse(userMessage) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    removeTypingIndicator();
    const response = generateResponse(userMessage);
    addMessage(response, 'bot');
}

// Generate response based on user message
function generateResponse(message) {
    const msg = message.toLowerCase();
    
    // Greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        return "Hello! I'm your health assistant. How can I help you today? Feel free to describe any symptoms or health concerns you're experiencing.";
    }
    
    if (msg.includes('good morning') || msg.includes('good afternoon') || msg.includes('good evening')) {
        return `Good ${message.includes('morning') ? 'morning' : message.includes('afternoon') ? 'afternoon' : 'evening'}! I'm here to help with your health questions. What would you like to know about today?`;
    }
    
    if (msg.includes('thank')) {
        return "You're welcome! If you have any more health questions or concerns, feel free to ask. Remember, I'm here to provide general health information, not a substitute for professional medical care.";
    }
    
    // Common responses based on keywords
    const responses = {
        'headache': "I understand you're experiencing a headache. Headaches can be caused by various factors including stress, dehydration, lack of sleep, tension, or sinus issues. Here are some suggestions:\n\n• Rest in a quiet, dark room\n• Stay hydrated by drinking plenty of water\n• Apply a cold or warm compress to your forehead or neck\n• Take over-the-counter pain relievers as directed\n• Practice deep breathing or relaxation techniques\n\nIf your headache is severe, persistent, or accompanied by other symptoms like fever, stiff neck, or vision changes, please seek medical attention immediately.",
        
        'fever': "I see you have a fever. A fever is your body's natural response to fighting infection. Here are some general suggestions:\n\n• Rest as much as possible\n• Stay well-hydrated with water, clear soups, or electrolyte drinks\n• Use fever-reducing medication like acetaminophen or ibuprofen as directed\n• Dress in lightweight clothing\n• Use light blankets if you feel chills\n\nSeek immediate medical care if:\n• Your fever exceeds 103°F (39.4°C)\n• Fever lasts more than 3 days\n• You have severe headache, rash, or difficulty breathing",
        
        'cough': "You're dealing with a cough. Coughs can be productive (with mucus) or dry. Here are some general tips:\n\n• Stay hydrated - warm liquids can soothe your throat\n• Use honey (for adults and children over 1 year old)\n• Try a humidifier to add moisture to the air\n• Gargle with warm salt water\n• Consider over-the-counter cough suppressants if needed\n\nSee a doctor if:\n• Cough persists beyond 2 weeks\n• You cough up blood or yellow/green mucus\n• You have difficulty breathing or chest pain",
        
        'cold': "It sounds like you might have a cold. Colds are caused by viruses and usually resolve on their own. Here are some suggestions:\n\n• Get plenty of rest\n• Drink warm fluids like tea, soup, or water\n• Use a humidifier\n• Try saline nasal sprays or drops\n• Gargle with salt water for a sore throat\n• Consider over-the-counter cold medications\n\nConsult a doctor if symptoms worsen or don't improve after 10 days, or if you develop a high fever.",
        
        'sore throat': "I see you have a sore throat. This can be caused by viruses, bacteria, or environmental factors. Here are some suggestions:\n\n• Gargle with warm salt water several times a day\n• Drink warm liquids like tea with honey\n• Use throat lozenges or hard candy\n• Stay hydrated\n• Rest your voice\n• Use a humidifier\n\nSeek medical attention if:\n• Sore throat is severe or lasts more than a week\n• You have difficulty swallowing or breathing\n• You have a high fever or rash",
        
        'stomach ache': "You're experiencing stomach pain. This can have many causes from minor to more serious. General suggestions:\n\n• Rest and avoid solid foods for a few hours\n• Sip small amounts of water or clear fluids\n• Try bland foods like toast, rice, or bananas when ready\n• Apply a warm compress to your abdomen\n• Avoid fatty, spicy, or acidic foods\n\nSeek immediate care for severe pain, pain with vomiting blood, or if you suspect food poisoning.",
        
        'fatigue': "You're feeling tired or fatigued. This can be caused by many factors. Here are some suggestions:\n\n• Ensure you're getting 7-9 hours of quality sleep\n• Stay hydrated\n• Eat a balanced diet with iron-rich foods\n• Exercise moderately (consult your doctor first)\n• Manage stress through relaxation techniques\n• Limit caffeine and alcohol\n\nSee a doctor if fatigue persists for more than 2 weeks despite rest, or is accompanied by other concerning symptoms.",
        
        'body pain': "You're experiencing body aches. This can occur with infections, stress, or physical exertion. General suggestions:\n\n• Rest and get plenty of sleep\n• Stay well-hydrated\n• Take over-the-counter pain relievers as directed\n• Apply heat or ice to affected areas\n• Take a warm bath\n• Gentle stretching may help\n\nConsult a healthcare provider if pain is severe, unexplained, or accompanied by fever or other symptoms."
    };
    
    // Check for keywords
    for (const [symptom, response] of Object.entries(responses)) {
        if (msg.includes(symptom)) {
            return response;
        }
    }
    
    // Default response
    return `Thank you for sharing: "${message}". \n\nI understand you have a health concern. To provide better assistance, could you tell me more?\n\n• How long have you been experiencing this?\n• Are there any other symptoms?\n• Your age group (for reference only)?\n\nThis helps me give you more relevant information. Remember, this is general guidance only - please consult a healthcare professional for proper diagnosis and treatment.`;
}

// Add message to chat
function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = `<i class="fas ${type === 'bot' ? 'fa-robot' : 'fa-user'}"></i>`;
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Format text with line breaks
    const formattedText = text.replace(/\n/g, '<br>');
    content.innerHTML = `<p>${formattedText}</p>`;
    
    const time = document.createElement('span');
    time.className = 'message-time';
    time.textContent = 'Just now';
    
    content.appendChild(time);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    isTyping = true;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Clear chat
function clearChat() {
    chatMessages.innerHTML = `
        <div class="message bot-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>Chat cleared! How can I help you today? Describe your symptoms or health concerns.</p>
                <span class="message-time">Just now</span>
            </div>
        </div>
    `;
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Initialize chat
console.log('MedCheckpoint Health Assistant loaded successfully!');

