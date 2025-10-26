```markdown
# 🧠 Smart WhatsApp Reminder & Action Bot

> A microservice-based MERN application that turns your WhatsApp messages into actionable reminders, notes, and calendar events — automatically.

---

## 📌 Overview

**Smart WhatsApp Reminder & Action Bot** lets users **create tasks, reminders, and calendar events directly from WhatsApp messages**.

It integrates with **Twilio WhatsApp API**, **Google Calendar**, and **Notion** to make productivity effortless — no need to switch apps!

**Example**:  
> You receive a WhatsApp message:  
> _“Hey, submit the report by 6 PM today.”_  
> → The bot detects “submit report” and “6 PM today”  
> → Creates a Google Calendar event  
> → Sends a WhatsApp confirmation ✅

---

## 🚀 Features

### 🤖 WhatsApp Integration
- Chat directly with the bot on WhatsApp.  
- Automatically recognizes tasks and reminders from messages.  
- Handles natural phrases like:  
  - “Call John at 5 PM”  
  - “Remind me to buy milk tomorrow morning”  
  - “Meeting with team on Friday 3 PM”

### 🧠 NLP-based Message Parsing
- Uses simple NLP to extract **intent**, **task**, and **time**.  
- Parses natural date/time formats and recurring reminders.

### 📅 Calendar & Note Integrations
- Creates Google Calendar events automatically.  
- Optionally syncs tasks to a Notion To-Do database.  
- Sends confirmation messages on WhatsApp.

### 🔔 Notifications
- WhatsApp reminders before task deadlines.  
- Daily task summary every morning.

### 🧩 Microservices Architecture
1. **Message Parser Service** – Detects tasks, intent, and time.  
2. **Reminder Service** – Stores and manages reminders.  
3. **Integration Service** – Syncs with Google Calendar/Notion.  
4. **Notification Service** – Sends WhatsApp reminders.  
5. **User Service** – Handles authentication and preferences.  
6. **API Gateway** – Routes requests between all services.

---

## 🏗️ Architecture Diagram

```text
                      ┌───────────────────────┐
                      │     WhatsApp User     │
                      └──────────┬────────────┘
                                 │
                      Twilio Webhook (Incoming)
                                 │
                                 ▼
                 ┌────────────┐
                 │ API Gateway│
                 └────┬───────┘
                      │
┌────────────────────────┼────────────────────────┐
│                        │                        │
▼                        ▼                        ▼
┌──────────────┐    ┌───────────────┐       ┌────────────────┐
│ Message      │    │ Reminder      │       │ Integration    │
│ Parser       │    │ Service       │       │ Service        │
│ (NLP + Date) │    │ (MongoDB)     │       │ (Google/Notion)│
└──────────────┘    └───────────────┘       └────────────────┘
│
▼
┌───────────────┐
│ Notification  │
│ Service (Bot) │
└───────────────┘
│
▼
WhatsApp (Twilio)
```

---

## 🧰 Tech Stack

| Layer | Technology |
|:------|:-----------|
| **Frontend (Dashboard)** | React.js + Tailwind CSS |
| **Backend (Microservices)** | Node.js + Express.js |
| **Database** | MongoDB (individual DB per service) |
| **Communication** | REST + RabbitMQ (async events) |
| **Auth** | JWT + OAuth2 (Google/Notion) |
| **Deployment** | Docker + Docker Compose |
| **External APIs** | Twilio WhatsApp API, Google Calendar API, Notion API |

---

## 📁 Folder Structure

```text
smart-whatsapp-bot/
│
├── api-gateway/
│   ├── server.js
│   └── routes/
│
├── services/
│   ├── message-parser/
│   │   ├── app.js
│   │   └── nlp/intentExtractor.js
│   │
│   ├── reminder-service/
│   │   ├── app.js
│   │   ├── models/Reminder.js
│   │   └── controllers/reminderController.js
│   │
│   ├── integration-service/
│   │   ├── googleCalendar.js
│   │   ├── notionSync.js
│   │   └── routes/integrate.js
│   │
│   ├── notification-service/
│   │   ├── twilioBot.js
│   │   └── scheduler.js
│   │
│   └── user-service/
│       ├── app.js
│       ├── models/User.js
│       └── routes/auth.js
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── docker-compose.yml
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/smart-whatsapp-reminder-bot.git
cd smart-whatsapp-reminder-bot
```

### 2️⃣ Configure environment variables

Each microservice should have its own `.env` file.

**Example `.env`**:
```env
MONGO_URI=mongodb://localhost:27017/reminders
JWT_SECRET=your_jwt_secret
TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=whatsapp:+14155238886
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_secret
NOTION_TOKEN=your_notion_token
```

### 3️⃣ Start services with Docker Compose
```bash
docker-compose up --build
```

### 4️⃣ Expose your local API for Twilio Webhooks

Use **Ngrok** for tunneling:
```bash
ngrok http 8000
```

Copy the generated URL and paste it into your **Twilio WhatsApp Webhook settings**.

---

## 💬 Example Conversation

**User:** `Remind me to call Rahul at 3 PM tomorrow.`  
**Bot:** `✅ Reminder created for tomorrow 3 PM — added to Google Calendar.`  

**User:** `Add a note in Notion.`  
**Bot:** `📝 Added to your Notion To-Do database.`

---

## 🧠 How It Works (Step-by-Step)

1. User sends a message → **Twilio Webhook** → `api-gateway`.  
2. `Message Parser Service` extracts task intent and time.  
3. `Reminder Service` stores and schedules the reminder.  
4. `Integration Service` adds event to Google Calendar / Notion.  
5. `Notification Service` sends WhatsApp confirmation.  
6. Scheduler triggers reminders before deadlines.

---

## 🧩 Future Enhancements

- 🔊 Voice message parsing (using OpenAI Whisper API)  
- 🌐 Multi-language support (Hindi, Spanish, etc.)  
- 👥 Shared reminders for teams/groups  
- 🧾 Smart summaries for daily/weekly tasks  
- 📈 Analytics dashboard for user productivity

