# itue301-exam-24dce117-B

# MediSlot Clinic Appointment Booking System

**Repository:** itue301-exam-24dce117-B

MediSlot is a clinic appointment booking system developed using React, Node.js, Express, MongoDB and Mongoose.

## Features

- Patient registration and login using JWT authentication.
- Doctor listing and availability management.
- Appointment booking and cancellation.
- Appointment status management for doctors.
- Appointment filtering by status and visit type.
- Lazy loading of the Doctor Panel.
- API response caching using Node Cache.
- Asynchronous appointment reminder using EventEmitter.

## Technologies Used

| Part | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Caching | Node Cache |
| Events | EventEmitter |

## Project Structure

```text
itue301-exam-24dce117-B/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── events/
│   ├── listeners/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
├── .env.example
└── README.md
```

## Requirements

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- VS Code
- Git

## MongoDB Setup

1. Install MongoDB Community Server or create a MongoDB Atlas cluster.
2. Make sure the MongoDB service is running if using a local installation.
3. Create a database named `medislot`.
4. Copy the MongoDB connection string.
5. Add the connection string to the backend `.env` file as `MONGO_URI`.
6. The application uses Mongoose to create and manage the User, Doctor and Appointment collections.
7. Run the seed script to insert sample doctors.

For a local MongoDB installation, use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/medislot
```

## Backend Setup

Open a terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/medislot
JWT_SECRET=your_secret_key
PORT=5000
```

For MongoDB Atlas, replace the local connection string with your Atlas connection string.

Insert sample doctors:

```bash
node seed.js
```

Start the backend:

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Authentication

- Patients register through the registration API.
- Passwords are hashed using bcryptjs.
- Login generates a JWT token.
- Protected routes require a valid token.
- Doctor accounts are assigned the doctor role directly in MongoDB.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register patient |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/doctors` | Get doctors |
| PATCH | `/api/v1/doctors/:id` | Toggle doctor availability |
| POST | `/api/v1/appointments` | Book appointment |
| GET | `/api/v1/appointments/my` | Get patient appointments |
| PATCH | `/api/v1/appointments/:id/cancel` | Cancel appointment |
| PATCH | `/api/v1/appointments/:id/status` | Update appointment status |

## Richardson Maturity Model

MediSlot follows **Level 2** of the Richardson Maturity Model.

- It uses resource-based URLs such as `/api/v1/appointments`.
- It uses HTTP methods such as GET, POST and PATCH.
- It uses HTTP status codes such as 200, 201, 400, 401, 403, 404 and 409.

The API does not implement hypermedia controls, so it does not reach Level 3.

## Bundle Size Comparison

Record the actual main JavaScript bundle sizes from the Vite build output before and after implementing lazy loading.

| Build | Main JavaScript Bundle Size |
|---|---|
| Before lazy loading | TO BE MEASURED |
| After lazy loading | TO BE MEASURED |

The DoctorPanel should appear as a separate JavaScript chunk after lazy loading.

## Cache Performance

The doctors API uses Node Cache with a TTL of 60 seconds.

Record the actual response times from Postman.

| Request | X-Cache | Response Time |
|---|---|---|
| Request 1 | MISS | TO BE MEASURED |
| Request 2 | MISS | TO BE MEASURED |
| Request 3 | MISS | TO BE MEASURED |
| Request 4 | HIT | TO BE MEASURED |
| Request 5 | HIT | TO BE MEASURED |
| Request 6 | HIT | TO BE MEASURED |
| Average MISS | — | TO BE CALCULATED |
| Average HIT | — | TO BE CALCULATED |

The HIT requests should generally be faster because the doctor data is served from cache instead of being fetched from MongoDB.

## Asynchronous Reminder

After an appointment is successfully booked, the backend emits an `appointment-booked` event.

The reminder listener simulates an SMS reminder with a two-second delay. The API response does not wait for the reminder to finish.

## Scaling Analysis

If MediSlot runs on three backend instances behind a load balancer:

1. Node Cache is stored separately in each instance. Redis can provide shared caching.
2. EventEmitter works only within one instance. RabbitMQ can distribute reminder events.
3. Simultaneous appointment requests can cause double booking across instances. Database-level atomic protection or transactions are needed.
4. The backend should remain stateless using JWT authentication and shared services for caching and events.

## Environment Variables

The root `.env.example` contains placeholder values for the backend environment.

Never commit real passwords, database credentials or JWT secrets.

## Author

Developed as part of the ITUE301 practical examination.

**Roll Number:** 24DCE117  
**Batch:** B
