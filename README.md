# URL Shortener

A full-stack URL shortener application built with React, Tailwind CSS, Node.js, and MongoDB.

## Features

- Shorten long URLs into compact links
- Track click statistics
- View recent shortened URLs
- Copy shortened URLs to clipboard
- Modern, responsive UI with Tailwind CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urlshortener
FRONTEND_URL=http://localhost:3000
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, for custom API URL):
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB locally:
```bash
mongod
```

Or use MongoDB Atlas and update the connection string in the `.env` file.

### Start Backend Server

In the `backend` directory:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend

In the `frontend` directory (in a new terminal):
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

- `POST /api/urls/shorten` - Create a short URL
- `GET /api/urls` - Get all shortened URLs
- `GET /api/urls/:shortCode` - Get URL by short code
- `GET /api/urls/:shortCode/redirect` - Redirect to original URL
- `GET /api/health` - Health check

## Usage

1. Open the application in your browser at `http://localhost:3000`
2. Enter a long URL in the input field
3. Click "Shorten" to generate a short URL
4. Copy the shortened URL and share it
5. View click statistics and recent URLs below

## Project Structure

```
UrlShortner/
├── backend/
│   ├── models/
│   │   └── Url.js
│   ├── routes/
│   │   └── urlRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UrlForm.js
│   │   │   └── UrlList.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Technologies Used

- **Frontend**: React, Tailwind CSS, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **URL Generation**: nanoid

