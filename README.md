# 🤖 AI Assistant

An intelligent AI-powered Assistant built using the **MERN Stack** and **Google Gemini AI**. This application enables users to interact with an AI assistant, manage multiple conversations, and securely store chat history in MongoDB.

---

## 🚀 Features

- 🤖 AI-powered Assistant using Google Gemini AI
- 💬 Real-time chatbot interface
- 📚 Multiple conversation support
- 💾 Chat history stored in MongoDB
- ✏️ Rename conversations
- 🗑️ Delete conversations
- ⚡ Fast and responsive user interface
- 🎨 Modern and clean dashboard
- 🔒 Secure environment variable configuration

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- React Icons

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## AI
- Google Gemini API

---

# 📂 Project Structure

```
AI-Assistant
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── backend
│   ├── config
│   ├── models
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/AI-Assistant.git
```

```bash
cd AI-Assistant
```

---

## Install Backend

```bash
cd backend
npm install
```

---

## Install Frontend

```bash
cd ../frontend
npm install
```

---

## Create .env File

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## Run Backend

```bash
cd backend
npm run dev
```

---

## Run Frontend

```bash
cd frontend
npm run dev
```

---

# 🌐 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/conversation` | Create a new conversation |
| GET | `/conversation` | Get all conversations |
| GET | `/conversation/:id` | Get conversation by ID |
| POST | `/home` | Send message to AI |
| PUT | `/chat/:id` | Rename conversation |
| DELETE | `/chat/:id` | Delete conversation |

---

# 🔮 Future Enhancements

- 🔐 User Authentication
- 🎤 Voice Chat
- 📎 File Upload Support
- 🌙 Dark & Light Mode
- 🌍 Multi-language Support
- 📱 Mobile Responsive Design
- 📊 AI Analytics Dashboard
- 🧠 Context-aware Conversations
- 📄 Export Chat History
- 🔔 Notifications

---

# 👨‍💻 Developed By

**Amir Khushroo**

B.Tech – Computer Science & Engineering (Data Science & AI)

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
