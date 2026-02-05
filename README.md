# 🏥 MedCheckpoint - Health Consultation Chatbot

Your personal AI-powered health assistant that helps users understand their symptoms and provides general health information for free.

![MedCheckpoint](https://ui-avatars.com/api/?name=MedCheckpoint&background=4F46E5&color=fff&size=200)

## ✨ Features

- 🤖 **AI-Powered Chatbot** - Get instant responses to health queries
- 🔍 **Symptom Checker** - Quick access to common symptom information
- 📱 **Responsive Design** - Works on all devices
- 👥 **Founder Section** - Meet the team behind MedCheckpoint
- 🔒 **Confidential** - Privacy-focused design
- ⚡ **Real-time Responses** - Instant health information

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd medcheckpoint
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
medcheckpoint/
├── package.json          # Project dependencies
├── server.js             # Backend server (Node.js/Express)
├── public/
│   ├── index.html        # Main homepage
│   ├── styles.css        # Styling
│   ├── app.js           # Frontend logic
│   └── disclaimer.html   # Medical disclaimer page
└── README.md            # This file
```

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Inter)
- **Design**: Modern, responsive CSS with CSS variables

## 💬 Chatbot Features

The chatbot can help with general information about:
- Headaches and migraines
- Fever and temperature
- Cough and cold
- Sore throat
- Stomach issues
- Fatigue
- Body pain

### Quick Symptoms
Click on any quick symptom button for instant information:
- 🤕 Headache
- 🌡️ Fever
- 🫁 Cough
- ❄️ Cold
- 💬 Sore Throat
- 🤢 Stomach Ache
- 🔋 Fatigue
- 💪 Body Pain

## 👥 Founders

- **Talha** - Technology & Healthcare Accessibility Advocate
- **Vareesha** - Healthcare Innovation Leader

Connect with them on social media!

## ⚠️ Medical Disclaimer

**Important**: This chatbot provides general health information only and is NOT a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns.

### When to Seek Immediate Help
- Chest pain or pressure
- Difficulty breathing
- Severe symptoms
- Medical emergencies

Call your local emergency services (911, 112, etc.) for emergencies.

## 🔧 Customization

### Adding More Symptoms
Edit `public/app.js` and add entries to the `responses` object:

```javascript
const responses = {
    'new symptom': "Your response here...",
    // Add more...
};
```

### Changing Colors
Edit `:root` variables in `public/styles.css`:

```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
    // ...
}
```

### Integrating Real AI
Replace the simulated response in `server.js` with actual AI API calls:

```javascript
// In server.js, replace generateHealthResponse with:
app.post('/api/chat', async (req, res) => {
    const { message } = req.body;
    // Call your AI API here
    const response = await callAIApi(message);
    res.json({ response });
});
```

## 📱 Responsive Design

MedCheckpoint is fully responsive and works on:
- 📱 Mobile phones (320px+)
- 📲 Tablets (768px+)
- 🖥️ Desktops (1200px+)

## 🔒 Security & Privacy

- No personal data is stored
- Conversations are temporary
- HTTPS recommended for production
- Input sanitization implemented

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or support:
- Email: support@medcheckpoint.com
- Issues: GitHub Issues

---

**Remember**: MedCheckpoint is for informational purposes only. Always consult healthcare professionals for medical advice. 🏥

