# 🎬 CineTrack — Movie Explorer & Watchlist

CineTrack is a full-stack movie discovery and watchlist management application built with React, Node.js, Express, and MongoDB.

Search for movies, explore detailed movie information, manage your personal watchlist, track watched movies, and monitor your movie-watching statistics.

## 🚀 Live Demo

- **Frontend:** [Open CineTrack](YOUR_VERCEL_URL)
- **Backend API:** https://movieflux-backend.onrender.com

## ✨ Features

### 🎥 Movie Discovery
- Search movies using the OMDb API.
- Explore detailed movie information.
- Browse movies with pagination.
- Filter movies by year and type.

### 🔐 Authentication & Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- User-specific watchlists.

### 📋 Watchlist Management
- Add movies to your personal watchlist.
- Remove movies from your watchlist.
- Mark movies as watched or unwatched.
- Persistent watchlist storage using MongoDB.
- Prevent duplicate movies in an individual user's watchlist.

### 📊 Dashboard
- View watchlist statistics.
- Track watched and unwatched movies.
- Visualize your movie-watching progress.

### 🛡️ Backend Security
- Helmet security headers.
- API rate limiting.
- Request validation.
- Centralized error handling.
- CORS configuration.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| React Router v5 | Client-side routing |
| Bootstrap 5 | Responsive UI |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Helmet | Security headers |
| express-rate-limit | API rate limiting |
| OMDb API | Movie data |

## 🏗️ Project Architecture

```text
CineTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── watchlistController.js
│   │
│   ├── middleware/
│   │   ├── authmiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── rateLimitMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Movie.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── watchlistRoutes.js
│   │
│   ├── utils/
│   │   └── AppError.js
│   │
│   ├── tests/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.js
│   └── ...
│
├── package.json
└── README.md
```

## 🔌 API Documentation

**Base URL:**

```text
https://movieflux-backend.onrender.com
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and receive JWT |

### Watchlist APIs

All watchlist endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/watchlist` | Get user's watchlist |
| POST | `/api/watchlist` | Add a movie |
| PATCH | `/api/watchlist/:id` | Update watched status |
| DELETE | `/api/watchlist/:id` | Remove a movie |
| GET | `/api/watchlist/stats` | Get watchlist statistics |

### Authentication Header

For protected endpoints:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example: Login Request

```json
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

### Example: Add Movie Request

```json
{
  "imdbID": "tt0133093",
  "Title": "The Matrix",
  "Year": "1999",
  "Type": "movie",
  "Poster": "movie-poster-url"
}
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- OMDb API key

### 1. Clone the repository

```bash
git clone https://github.com/Deepx241/cinetrack.git
cd cinetrack
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure frontend environment variables

Create a `.env` file in the frontend root:

```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Configure backend environment variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 6. Start the backend

From the backend directory:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

### 7. Start the frontend

Open another terminal in the project root:

```bash
npm start
```

The frontend will run at:

```text
http://localhost:3000
```

## 🔒 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `REACT_APP_API_URL` | Backend API base URL for React |

**Security:** Never commit actual `.env` files, database credentials, JWT secrets, or private API keys to GitHub.

## 🌐 Deployment

CineTrack is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend communicates with the deployed Express backend through its configured API base URL.

## 🧪 Testing

Backend testing uses:

- Jest
- Supertest

Run backend tests using:

```bash
cd backend
npm test
```

## 📌 Future Improvements

- [ ] Complete Jest and Supertest API test coverage.
- [ ] Add pagination, sorting, and filtering to watchlist APIs.
- [ ] Add Swagger API documentation.
- [ ] Improve production logging.
- [ ] Strengthen production CORS and security configuration.
- [ ] Add automated CI/CD workflows.

## 👨‍💻 Author

**Deep Kevadiya**

- GitHub: [@Deepx241](https://github.com/Deepx241)

---

⭐ If you find CineTrack useful, consider giving this repository a star!
