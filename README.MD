# 🚀 Job Scheduler & Automation System

A mini automation engine that allows users to create background jobs, run them, track their status, and trigger outbound webhooks when jobs complete.

Built as part of **Dotix Technologies – Full Stack Developer Skill Test**.

---

## 📌 Features

- Create background jobs with:
  - Task name
  - JSON payload
  - Priority (Low / Medium / High)
- Track job status:
  - `pending → running → completed`
- Simulated background processing (3 seconds delay)
- Dashboard with:
  - Job list
  - Filters by status & priority
  - Run Job button
  - Job detail page
- Outbound webhook triggered on job completion
- SQLite database storage

---

## 🧱 Tech Stack

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

### Backend
- Node.js
- Express.js
- Axios

### Database
- SQLite (can be replaced with MySQL easily)

---

## 🏗 Architecture
Frontend (Next.js)
        ↓
REST API (Node + Express)
        ↓
   SQLite Database
        ↓
Outbound Webhook (webhook.site)


---

## 🗄 Database Schema

Table: `jobs`

| Column     | Type     | Description                    |
|------------|----------|--------------------------------|
| id         | INTEGER  | Primary Key                    |
| taskName   | TEXT     | Job name                       |
| payload    | TEXT     | JSON payload                   |
| priority   | TEXT     | Low / Medium / High            |
| status     | TEXT     | pending / running / completed |
| createdAt  | DATETIME | Created timestamp              |
| updatedAt  | DATETIME | Updated timestamp              |

---

## 🔌 API Endpoints

### 1. Create Job  
**POST** `/jobs`

```json
{
  "taskName": "Send Email",
  "payload": {"to":"test@gmail.com","message":"Hello"},
  "priority": "High"
}

---

### 2. List Jobs

**GET** `/jobs`

---

### 3. Job Detail

**GET** `/jobs/:id`

---

### 4. Run Job

**POST** `/run-job/:id`

Simulates:

1. status → running
2. wait 3 seconds
3. status → completed
4. triggers webhook

---

🌐 Webhook Integration

When a job completes, a POST request is sent to a webhook URL.

Example payload:

{
  "jobId": 1,
  "taskName": "Send Email",
  "priority": "High",
  "payload": {
    "to": "test@gmail.com",
    "message": "Hello"
  },
  "completedAt": "2026-01-29T12:00:00Z"
}


Webhook tested using:
👉 https://webhook.site

---

⚙ Setup Instructions
1️⃣ Clone repository
git clone <https://github.com/RohilaReddyYellakonda/job-scheduler.git>
cd job-scheduler

---

2️⃣ Backend Setup
cd backend
npm install
node server.js


Backend runs on:

http://localhost:5000

---

3️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:3000

---

🖥 UI Screens
- Dashboard with job list
- Create job form
- Filters (status & priority)
- Job detail page with formatted JSON payload

---

🔐 Production Readiness
- Environment separation (frontend/backend)
- REST API design
- Error handling
- Async job simulation
- Webhook retry possibility
- Modular structure
- Code readability

---

📂 Project Structure
/frontend
   /app
      /job/[id]/page.tsx
      page.tsx
/backend
   server.js
   db.js
README.md

---

🤖 AI Usage Disclosure

AI tools were used in this project as allowed by the assignment.

## Tools Used
- ChatGPT

## Model
- GPT-5.2

## Example Prompts Used
- "Generate Node.js Express backend for job scheduler"
- "Generate Next.js dashboard UI with Tailwind"
- "Create README for full stack assignment"
- "Fix ES module import error in Node.js"
- "Explain webhook integration"

## AI Helped With
- Backend API structure
- Frontend UI components
-Debugging errors
-README documentation

Final implementation, testing, and integration were done manually.

---

🏁 Conclusion

This project demonstrates:

- Full-stack development skills
- REST API design
- Async background job simulation
- Webhook integration
- Clean UI dashboard
- Database handling
Built as a technical assignment for Dotix Technologies.

---

👤 Author

Rohila Reddy Yellakonda