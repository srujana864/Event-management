# Event Management System (Backend)

A backend project for an **Event Management Platform** built with **Node.js, Express, and MongoDB**.  
This backend allows users to:  

1. Create and manage events (title, description, date, time, location, capacity).  
2. Register for an event (with capacity validation).  
3. View all events and filter by date/location.  
4. Cancel event registrations.  
5. Includes **user authentication** and **admin roles** for managing event approvals.  

This project is designed to be used with a React frontend.

---

## 🚀 Features
- User signup/login with authentication (JWT).  
- Role-based access (User/Admin).  
- CRUD operations for events.  
- Event registration with capacity check.  
- Cancel registrations.  
- Filter events by date or location.  

---

## 🛠️ Tech Stack
- **Node.js** - Backend runtime  
- **Express.js** - Web framework  
- **MongoDB** - Database  
- **Mongoose** - ODM for MongoDB  
- **JWT** - Authentication  
- **bcryptjs** - Password hashing  
- **dotenv** - Environment variables  
- **CORS** - Enable API access from frontend  

---

## 📂 Project Structure
```
event-management-backend/
│── server.js
│── config/
│   └── db.js
│── models/
│   ├── User.js
│   ├── Event.js
│   └── Registration.js
│── routes/
│   ├── authRoutes.js
│   ├── eventRoutes.js
│   └── registrationRoutes.js
│── middleware/
│   ├── auth.js
│   └── errorHandler.js
│── package.json
│── .env
│── README.md
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/event-management-backend.git
   cd event-management-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory and add:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/event_management
   JWT_SECRET=yourSecretKey
   PORT=5000
   ```

4. **Run the server (development mode)**
   ```bash
   npm run dev
   ```

   or in production:
   ```bash
   npm start
   ```

---

## 📡 API Endpoints

### 🔹 Authentication
- **POST** `/api/auth/register` → Register a new user  
- **POST** `/api/auth/login` → Login user and get token  

### 🔹 Events
- **POST** `/api/events` → Create a new event (Admin only)  
- **GET** `/api/events` → List all events  
- **GET** `/api/events?date=YYYY-MM-DD` → Filter events by date  
- **GET** `/api/events?location=city` → Filter events by location  
- **PUT** `/api/events/:id` → Update an event (Admin only)  
- **DELETE** `/api/events/:id` → Delete an event (Admin only)  

### 🔹 Registrations
- **POST** `/api/registrations/:eventId` → Register for an event  
- **DELETE** `/api/registrations/:id` → Cancel registration  

---

## 🧪 Example API Usage

### Create Event (Admin)
```json
POST /api/events
{
  "title": "Tech Conference",
  "description": "Annual tech meetup",
  "date": "2025-09-30",
  "time": "10:00",
  "location": "Hyderabad",
  "capacity": 100
}
```

### Register for an Event
```json
POST /api/registrations/:eventId
{
  "userId": "64a1bc23f9e3d8c123456789"
}
```

---

## 🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.  

---

## 📜 License
This project is licensed under the **MIT License**.  
