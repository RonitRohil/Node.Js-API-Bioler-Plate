# Node.js API Boilerplate

A production-ready Node.js REST API starter with authentication, database ORM, input validation, and Docker support — built so you can skip the setup and start building.

## What's included

**Auth**
- JWT-based login and registration flow
- Token generation utility (`utils/generateToken.js`)
- Input validation on auth routes (`validations/authValidations.js`)

**Architecture**
- Clean layered structure — routes → controllers → services → Prisma
- Centralized error handler middleware
- Standardized API response helper (`utils/apiResponse.js`)

**Database**
- Prisma ORM with PostgreSQL
- User model with unique email index
- Migration tracked and committed

**Infrastructure**
- Dockerfile + docker-compose for local development
- `.env` based config

---

## Project structure

```
src/
├── controllers/
│   └── authController.js     # Request handling
├── middlewares/
│   └── errorHandler.js       # Global error handling
├── routes/
│   └── index.js              # Route definitions
├── services/
│   └── authService.js        # Business logic
├── utils/
│   ├── apiResponse.js        # Standardized response format
│   └── generateToken.js      # JWT utility
├── validations/
│   └── authValidations.js    # Input validation
├── index.js
└── server.js
prisma/
├── schema.prisma             # User model
└── migrations/               # DB migration history
DockerFile
docker-compose.yml
```

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/RonitRohil/nodejs-api-boilerplate.git
cd nodejs-api-boilerplate
npm install
```

### 2. Set up environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
JWT_SECRET="your_jwt_secret"
PORT=3000
```

### 3. Run database migration

```bash
npx prisma migrate dev
```

### 4. Start the server

```bash
# Development
npm run dev

# Production
npm start
```

### 5. Run with Docker

```bash
docker-compose up --build
```

Server runs at `http://localhost:3000`

---

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

---

## Stack

| Layer | Tech |
|-------|------|
| Runtime | Node.js |
| Framework | Express.js |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth | JWT |
| Containerization | Docker |

---

## Why this exists

Setting up auth, error handling, validation, and a clean folder structure takes 2-3 hours every new project. This boilerplate cuts that to under 5 minutes — clone, configure `.env`, run migrations, start building.

---

## Author

**Ronit Jain** — [GitHub](https://github.com/RonitRohil) · [LinkedIn](https://www.linkedin.com/in/ronitjain0402/)