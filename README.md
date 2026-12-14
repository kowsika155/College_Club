# College Club Management System

A beginner-friendly full-stack project built with Spring Boot 3, Spring Security, JWT, MySQL, and React + Vite.

## Features
- Student registration and login
- BCrypt password hashing
- JWT-based stateless authentication
- Student role can view the club directory
- Admin role can add, edit, and delete clubs
- React frontend with login, registration, directory, and admin workspace

## Project structure

```text
college-club-management/
  backend/
    src/main/java/com/example/club/
      config/
      controller/
      dto/
      model/
      repository/
      security/
      service/
  frontend/
    src/
```

## 1. Database

Create a MySQL database (or let the JDBC URL create it):

```sql
CREATE DATABASE college_club_db;
```

In `backend/src/main/resources/application.properties`, set your database username and password, or set environment variables:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

Set `JWT_SECRET` to a long random secret (at least 32 bytes).

## 2. Run backend

Requirements: Java 17+ and Maven.

```bash
cd backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

## 3. Create the first admin

Set these environment variables before starting the backend:
- `ADMIN_USERNAME=clubadmin`
- `ADMIN_PASSWORD=<a-strong-password>`

On startup, the app creates this ADMIN user if it does not already exist. Do not use a weak password. Public registration always creates STUDENT accounts; it cannot choose its own role.

Windows PowerShell example:

```powershell
$env:ADMIN_USERNAME="clubadmin"
$env:ADMIN_PASSWORD="Choose-A-Strong-Password"
mvn spring-boot:run
```

If you start without `ADMIN_PASSWORD`, no admin account is seeded. Set it and restart.

## 4. Run frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

Optional: set `VITE_API_URL` if the backend is hosted elsewhere. It should end in `/api`, for example `https://your-api.example.com/api`.

## 5. API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/clubs` | STUDENT or ADMIN |
| GET | `/api/clubs/{id}` | STUDENT or ADMIN |
| POST | `/api/clubs` | ADMIN |
| PUT | `/api/clubs/{id}` | ADMIN |
| DELETE | `/api/clubs/{id}` | ADMIN |

Login returns `token`, `username`, and `role`. The frontend automatically sends the token as `Authorization: Bearer <token>`.

## Notes
- This is a learning/demo starter, not a production-ready deployment.
- For production, use HTTPS, a strong secret stored outside source control, stronger input/error handling, rate limiting, and a proper account recovery flow.
- The initial admin seeder only creates an admin if `ADMIN_PASSWORD` is set and the username does not already exist.
