const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Simple health response generator (replace with actual AI integration)
function generateHealthResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Common symptoms and responses
    const symptomResponses = {
        'headache': 'Headaches can be caused by stress, dehydration, lack of sleep, or tension. Try resting in a quiet room, staying hydrated, and taking over-the-counter pain relievers if needed. If headaches persist or worsen, please consult a healthcare professional.',
        'fever': 'A fever indicates your body is fighting an infection. Stay hydrated, rest, and monitor your temperature. Use fever-reducing medication as directed. Seek medical attention if fever exceeds 103°F (39.4°C) or lasts more than 3 days.',
        'cough': 'Coughs can be caused by colds, allergies, or respiratory issues. Stay hydrated, use honey for soothing (if over 1 year old), and consider humidifiers. See a doctor if cough persists beyond 2 weeks or is accompanied by breathing difficulties.',
        'cold': 'Colds are viral infections. Rest, drink plenty of fluids, and use saline nasal sprays. Symptomatic treatments like decongestants can help. Consult a doctor if symptoms worsen or don't improve in 10 days.',
        'stomach ache': 'Stomach aches can result from various causes. Try bland foods, ginger tea, and rest. Seek immediate care for severe pain, vomiting blood, or persistent symptoms.',
        'fatigue': 'Fatigue can stem from poor sleep, stress, diet, or underlying conditions. Ensure 7-9 hours of sleep, stay hydrated, and maintain a balanced diet. Consult a healthcare provider if fatigue persists.',
        'sore throat': 'Sore throats often accompany colds or infections. Gargle with warm salt water, stay hydrated, and use throat lozenges. See a doctor if sore throat is severe or persists beyond a week.',
        'body pain': 'Body pain can result from exercise, stress, or illness. Rest, stay hydrated, and consider over-the-counter pain relief. Consult a healthcare professional if pain is severe or unexplained.'
    };

    // Check for keywords in user message
    for (const [symptom, response] of Object.entries(symptomResponses)) {
        if (message.includes(symptom)) {
            return response;
        }
    }

    // Default response
    return `Thank you for your question about: "${userMessage}". 

I'm a health assistant chatbot. While I can provide general health information, please remember:

1. This is not a substitute for professional medical advice
2. If you're experiencing a medical emergency, call emergency services immediately
3. For accurate diagnosis and treatment, please consult a licensed healthcare provider

Could you provide more details about your symptoms? For example:
- How long have you been experiencing this?
- Any other symptoms you're noticing?
- Your age group (for better guidance)

This helps me provide more helpful information!`;
}

// Chat endpoint
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    // Simulate AI thinking time
    setTimeout(() => {
        const response = generateHealthResponse(message);
        res.json({ 
            response: response,
            timestamp: new Date().toISOString()
        });
    }, 1000);
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`MedCheckpoint server running on http://localhost:${PORT}`);
});

