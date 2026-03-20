# AI Event Concierge — Backend

> Submission for **LOUDER** Full Stack Engineer Intern Assignment  
> Built by **Divanshu Kachhawa** · divanshu1704@gmail.com

## 🔗 Live Demo

**Frontend:** https://loudr-submission-frontend1.vercel.app  
**Backend API:** https://loudr-submission-backend-1.onrender.com

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js + Express |
| AI Model | Groq API (LLaMA 3.1 8B Instant) |
| Database | MongoDB Atlas + Mongoose |
| Deployment | Render |

---

## 📦 API Endpoints

### `POST /api/generate-event`
Takes a natural language event description and returns an AI-generated venue proposal.

**Request Body:**
```json
{
  "query": "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
}
```

**Response:**
```json
{
  "_id": "...",
  "userInput": "...",
  "venueName": "Alpine Lodge",
  "location": "Manali, Himachal Pradesh",
  "estimatedCost": "$3,800",
  "reason": "Secluded mountain setting ideal for focused leadership sessions...",
  "highlights": [
    "Private conference room with mountain views",
    "Team-building outdoor activities",
    "All-inclusive meals and accommodation",
    "High-speed WiFi for hybrid sessions"
  ],
  "createdAt": "2026-03-20T..."
}
```

---

### `GET /api/history`
Returns all previous event proposals, sorted newest first.

**Response:** Array of event objects (same structure as above)

---

## 🚀 Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/Divanshu17/loudr-submission-backend.git
cd loudr-submission-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file in the root
```env
MONGO_URI=your_mongodb_atlas_connection_string
GROQ_API_KEY=your_groq_api_key
FRONTEND_URL=http://localhost:3000
PORT=5000
```

### 4. Start the server
```bash
node server.js
```

Server runs at `http://localhost:5000`

---

## 📁 Project Structure

```
backend/
├── models/
│   └── eventModel.js       # Mongoose schema (userInput, venueName,
│                           # location, estimatedCost, reason, highlights)
├── routes/
│   └── eventRoutes.js      # POST /generate-event, GET /history
├── .gitignore
├── package.json
└── server.js               # Express app entry point
```

---

## 🧠 AI Prompting Strategy

The prompt instructs the LLM to:
- Return **only valid JSON** — no markdown, no explanation
- Always include a `highlights` array of 3–5 short bullet points
- Keep `reason` concise (2–3 lines)
- Fall back to a default response if JSON parsing fails

This ensures consistent, structured output on every request.