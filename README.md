# न्यायSahayak (Multilingual Legal Awareness Digital Assistant)

A full-stack React.js + Node.js/Express.js + MongoDB web application designed to improve legal awareness and digital justice accessibility among marginalized and underprivileged communities in India. 

The application is fully localized and supports **8 major Indian languages**: English, Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, and Marathi, with integrated Web Speech voice accessibility (text-to-speech reading and microphone speech recognition).

---

## 🛠️ Technology Stack

- **Frontend**: React.js, Tailwind CSS v4, Lucide Icons, Web Speech API (speech-to-text / text-to-speech)
- **Backend**: Node.js, Express.js (REST APIs, JWT Authentication, Google Generative AI Gemini integration)
- **Database**: MongoDB (Mongoose Schema models)

---

## 📂 Project Structure

```
├── backend/
│   ├── data/
│   │   └── seedData.js        # Localized legal rights seed content
│   ├── middleware/
│   │   └── auth.js            # JWT verification middleware
│   ├── models/
│   │   ├── User.js            # User Schema & Password Hashing
│   │   ├── LegalInformation.js# Legal Rights & Translation Map Schema
│   │   ├── UserQuery.js       # Chat history logger Schema
│   │   └── Feedback.js        # Site reviews & Rating Schema
│   ├── routes/
│   │   ├── auth.js            # Registration, Login & Profile routes
│   │   ├── legal.js           # Rights search & seeding routes
│   │   ├── assistant.js       # Chatbot route (Gemini + local fallback)
│   │   └── feedback.js        # User rating submission routes
│   ├── tests/
│   │   └── test_api.js        # Automated API test script
│   ├── package.json
│   └── server.js              # Express app & Mongo connector (runs on port 5000)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx     # Responsive navbar with language switcher
    │   │   └── Footer.jsx     # Helpline lists & social footer
    │   ├── pages/
    │   │   ├── Home.jsx       # Landing page (neat layout & category links)
    │   │   ├── LegalInformation.jsx # Search & category view with voice play (TTS)
    │   │   ├── AskAssistant.jsx # Chatbot with microphone (STT) & audio answers (TTS)
    │   │   ├── Documents.jsx  # Sample template formats (FIR, RTI, Consumer court)
    │   │   ├── AboutUs.jsx    # Project vision & Feedback submission log
    │   │   └── Auth.jsx       # Login/Register view
    │   ├── translations.js    # UI localization dictionary (8 languages)
    │   ├── index.css          # Tailwind imports & style layers
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Install **Node.js** (v18+)
- Install **MongoDB** locally, or set up a MongoDB Atlas cloud URI.

### 2. Startup Commands

#### Step A: Run Backend Server
```bash
cd backend
npm install
node server.js
```
*Note: The server will automatically connect to `mongodb://localhost:27017/legal_assistant` and seed the database with legal content in all 8 languages if it is empty.*

To configure a different port or supply a **Gemini API Key**, create a `.env` file in the `backend/` directory:
```env
MONGODB_URI=mongodb://localhost:27017/legal_assistant
JWT_SECRET=your_jwt_signing_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Step B: Run Frontend Client
```bash
cd ../frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🔊 Key Features

- **Language Switcher**: Dynamically changes page text, headers, and rights articles among English, Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, and Marathi.
- **Voice Dictate (Speech-to-Text)**: Tap the microphone icon inside the chatbot page to speak your query. Transcribed text will appear in your chosen language script.
- **Listen (Text-to-Speech)**: Tap the speaker icon beside any legal topic or chatbot reply to hear the text read aloud in the native voice.
- **Seeded Categories**: Category navigation cards for Women Rights, Child Rights, Labour Rights, Consumer Rights, Property Rights, and Cybercrime Awareness.
- **Documents & Form Templates**: Interactive sample outlines showing how to file an FIR, submit an RTI application, draft consumer court claims, etc.
