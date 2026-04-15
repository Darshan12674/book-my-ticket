# 🎟️ Book My Ticket - Secure Edition

This project is an extended version of the **Book My Ticket** starter platform. Built as a follow-up assignment for the **Chai Aur SQL** series, it focuses on implementing a robust authentication layer and a protected booking flow using PostgreSQL.

## 🚀 Features Added (The Extensions)

Unlike the base code, this version includes:
* **User Authentication**: Full Register and Login flow using `bcrypt` for password hashing and `JWT` for session management.
* **Input Validation**: Used `Zod` to validate user data (email, password length, etc.) before it hits the database.
* **Auth Middleware**: A custom middleware that protects the booking route. Only logged-in users with a valid token can book seats.
* **Concurrency Control**: Implemented `SELECT ... FOR UPDATE` SQL transactions to prevent "Race Conditions" (two people booking the same seat at the exact same time).
* **User Association**: Bookings are now automatically associated with the logged-in user's name extracted from the JWT payload.

## 🛠️ Tech Stack
* **Backend**: Node.js, Express.js
* **Database**: PostgreSQL
* **Security**: JSON Web Tokens (JWT), Bcrypt.js
* **Validation**: Zod
* **Frontend**: HTML5, Tailwind CSS (CDN)

## 🏗️ Setup Instructions

### 1. Database Configuration
Create a PostgreSQL database and run the following schema (also found in `schema.sql`):
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(300) UNIQUE NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE seats (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    isbooked INT DEFAULT 0
);

-- Initialize 40 seats
INSERT INTO seats (isbooked)
SELECT 0 FROM generate_series(1, 40);
