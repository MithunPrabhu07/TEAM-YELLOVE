# 💛 TEAM YELLOVE — Student Team Members Management App

> **Course:** 21CSS301T – Full Stack Development | SRMIST, Kattankulathur
> **Assessment:** CLAT-2 (Online Assessment) | Academic Year 2024-25 (Even)

A full-stack MERN application to manage student team members — add profiles with photos, view all members, and explore individual member details.

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React.js + React Router + Axios   |
| Backend    | Node.js + Express.js              |
| Database   | MongoDB (via Mongoose)            |
| File Upload| Multer                            |
| Styling    | Custom CSS (Poppins font)         |

---

## 📁 Project Structure

```
team-yellove/
├── backend/
│   ├── models/
│   │   └── Member.js        # Mongoose schema
│   ├── routes/
│   │   └── members.js       # REST API routes
│   ├── uploads/             # Uploaded images stored here
│   ├── .env                 # MongoDB URI & Port
│   ├── package.json
│   └── server.js            # Express app entry
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── AddMemberPage.js
│   │   │   ├── ViewMembersPage.js
│   │   │   └── MemberDetailsPage.js
│   │   ├── App.js           # Router + Navbar + Footer
│   │   ├── App.css          # Global styles
│   │   └── index.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or above)
- MongoDB (running locally or MongoDB Atlas)
- MongoDB Compass (optional, for GUI)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/<your-username>/TEAM-YELLOVE.git
cd TEAM-YELLOVE
```

### Step 2 — Setup Backend
```bash
cd backend
npm install
```

Edit `.env` file:
```
MONGO_URI=mongodb://localhost:27017/teamyellov
PORT=5000
```
> 📌 Replace with your MongoDB Atlas URI if using cloud (see MongoDB Connection Guide below)

```bash
npm run dev    # or: npm start
```
Backend starts at: **http://localhost:5000**

### Step 3 — Setup Frontend
```bash
cd ../frontend
npm install
npm start
```
Frontend starts at: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint              | Description                  |
|--------|-----------------------|------------------------------|
| GET    | `/api/members`        | Get all team members         |
| GET    | `/api/members/:id`    | Get a single member by ID    |
| POST   | `/api/members`        | Add a new member (with image)|
| DELETE | `/api/members/:id`    | Delete a member              |

### Test in Browser:
- All members: http://localhost:5000/api/members
- Single member: http://localhost:5000/api/members/`<id>`

---

## 🗄️ MongoDB Connection Guide

### Option A — Local MongoDB
1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB service: `mongod`
3. In `.env`: `MONGO_URI=mongodb://localhost:27017/teamyellov`

### Option B — MongoDB Atlas (Cloud)
1. Go to https://cloud.mongodb.com and sign up/login
2. Create a free cluster
3. Click **Connect → Drivers** and copy the connection string
4. In `.env`: `MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/teamyellov`
5. Whitelist your IP in Atlas Network Access

---

## 📄 Pages

| Page             | Route              | Description                           |
|------------------|--------------------|---------------------------------------|
| Home             | `/`                | Landing page with team intro          |
| Add Member       | `/add-member`      | Form to add a new member with photo   |
| View Members     | `/members`         | Grid of all team members              |
| Member Details   | `/members/:id`     | Full profile of a single member       |

---

## 👥 Team

**TEAM YELLOVE** — SRM Institute of Science and Technology
School of Computing, Kattankulathur – 603203
