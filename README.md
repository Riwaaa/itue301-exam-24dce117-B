# itue301-exam-24dce117-B

## Scaling Analysis

If MediSlot runs on three backend instances behind a load balancer:

1. Node-cache is stored separately in each instance, so cached data may become inconsistent. Redis can provide shared caching.
2. EventEmitter works only within one instance. A message queue such as RabbitMQ can distribute reminder events.
3. Two instances may accept the same appointment slot simultaneously. MongoDB transactions and database-level protection are needed to prevent double booking.
4. The backend should remain stateless, using JWT authentication and shared services for caching and events.


## Project Setup

### Requirements
- Node.js
- MongoDB
- VS Code

### Backend Setup
1. Open the backend folder.
2. Run `npm install`.
3. Create a `.env` file using `.env.example`.
4. Add your MongoDB connection string and JWT secret.
5. Run `node seed.js` to add sample doctors.
6. Run `npm start`.

Backend URL: `http://localhost:5000`

### Frontend Setup
1. Open the frontend folder in another terminal.
2. Run `npm install`.
3. Create `.env` using `.env.example`.
4. Run `npm run dev`.

### Database
MongoDB stores users, doctors and appointments.
Mongoose is used to define schemas and interact with MongoDB.



## Richardson Maturity Model

MediSlot REST API follows **Level 2** of the Richardson Maturity Model.

- It uses resource-based URLs such as `/api/v1/appointments`.
- It uses HTTP methods such as GET, POST and PATCH.
- It uses HTTP status codes such as 200, 201, 400, 401, 403 and 404.

It does not implement hypermedia links, so it does not reach Level 3.

