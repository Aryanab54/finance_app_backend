# Finance App

A backend REST API to manage personal or team finances — track income, expenses, and get a dashboard overview of where money is going.

Built with Node.js, Express, and MongoDB.

---

## What it does

- Register and login users with JWT-based auth
- Role-based access (admin, analyst, viewer) so not everyone can do everything
- Create, update, delete financial records (income/expense)
- Dashboard endpoints for summaries, category breakdowns, monthly trends, and recent activity
- Input validation on all routes so bad data doesn't sneak in

---

## Roles

| Role     | What they can do                                      |
|----------|-------------------------------------------------------|
| admin    | Everything — manage users, records, view dashboard    |
| analyst  | Create/update records, view dashboard                 |
| viewer   | Read-only — recent activity only                      |

---

## Getting started

1. Clone the repo and install dependencies

```bash
npm install
```

2. Create a `.env` file in the root

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

3. Start the server

```bash
node app.js
```

Server runs on `http://localhost:3000`

---

## API Routes

### Auth
| Method | Endpoint             | Access  |
|--------|----------------------|---------|
| POST   | /api/users/register  | Public  |
| POST   | /api/users/login     | Public  |

### Users
| Method | Endpoint             | Access  |
|--------|----------------------|---------|
| GET    | /api/users           | Admin   |
| PATCH  | /api/users/:id       | Admin   |

### Records
| Method | Endpoint             | Access           |
|--------|----------------------|------------------|
| POST   | /api/records         | Admin, Analyst   |
| GET    | /api/records         | All roles        |
| PATCH  | /api/records/:id     | Admin, Analyst   |
| DELETE | /api/records/:id     | Admin only       |

### Dashboard
| Method | Endpoint                  | Access           |
|--------|---------------------------|------------------|
| GET    | /api/dashboard/summary    | Admin, Analyst   |
| GET    | /api/dashboard/categories | Admin, Analyst   |
| GET    | /api/dashboard/trends     | Admin, Analyst   |
| GET    | /api/dashboard/recent     | All roles        |

---

## 📄 API Documentation

View full API documentation here:
https://documenter.getpostman.com/view/42112886/2sBXiqFUzm

---

## Tech stack

- Node.js + Express 5
- MongoDB + Mongoose
- JWT for auth
- bcryptjs for password hashing
- express-validator for input validation
