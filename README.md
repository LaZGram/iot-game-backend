# Flexipad Backend API

NestJS backend for storing and managing Flexipad gameplay results.

## Tech Stack
- NestJS
- MongoDB (via Mongoose)
- TypeScript

## Project Structure

```
Backend/
├── src/
│   ├── one-pad-mode/
│   │   ├── controllers/
│   │   │   └── game-session.controller.ts
│   │   ├── services/
│   │   │   └── game-session.service.ts
│   │   ├── repositories/
│   │   │   └── game-session.repository.ts
│   │   ├── schemas/
│   │   │   └── game-session.schema.ts
│   │   ├── dto/
│   │   │   ├── create-game-session.dto.ts
│   │   │   └── game-session-response.dto.ts
│   │   └── one-pad-mode.module.ts
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── .gitignore
├── nest-cli.json
├── package.json
└── tsconfig.json
```

## Setup Instructions

### 1. Install Dependencies
```bash
cd Backend
npm install
```

### 2. Setup Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/flexipad
PORT=3000
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running on your machine:
```bash
# Using MongoDB service
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 4. Run the Backend Server
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The server will start at: `http://localhost:3000`

## API Endpoints

### POST /one-pad-mode/sessions
Create a new game session

**Request Body:**
```json
{
  "padId": 0,
  "hitCount": 15,
  "missCount": 3,
  "totalRounds": 18,
  "accuracy": 83.3,
  "sessionStartTime": 1703462400000,
  "sessionDuration": 60,
  "averageReactionTime": 450,
  "pressTimes": [420, 380, 510, 440, 390],
  "pressRecords": [
    {
      "pressNumber": 1,
      "color": "green",
      "result": "hit",
      "reactionTime": 420,
      "timestamp": 1703462401000
    },
    {
      "pressNumber": 2,
      "color": "red",
      "result": "miss",
      "reactionTime": 380,
      "timestamp": 1703462403000
    }
  ],
  "gameConfig": {
    "redProbability": 0.3,
    "redDisplayDuration": 800,
    "greenTimeout": 3000,
    "enableGreenTimeout": true,
    "sessionTimeLimit": 60
  }
}
```

### GET /one-pad-mode/sessions
Get all game sessions

### GET /one-pad-mode/sessions/:id
Get a specific session by ID

### GET /one-pad-mode/sessions/pad/:padId
Get all sessions for a specific pad

## Testing with cURL

### Create a Session
```bash
curl -X POST http://localhost:3000/one-pad-mode/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "padId": 0,
    "hitCount": 15,
    "missCount": 3,
    "totalRounds": 18,
    "accuracy": 83.3,
    "sessionStartTime": 1703462400000,
    "sessionDuration": 60,
    "averageReactionTime": 450,
    "pressTimes": [420, 380, 510, 440, 390],
    "pressRecords": [
      {
        "pressNumber": 1,
        "color": "green",
        "result": "hit",
        "reactionTime": 420,
        "timestamp": 1703462401000
      }
    ],
    "gameConfig": {
      "redProbability": 0.3,
      "redDisplayDuration": 800,
      "greenTimeout": 3000,
      "enableGreenTimeout": true,
      "sessionTimeLimit": 60
    }
  }'
```

### Get All Sessions
```bash
curl http://localhost:3000/one-pad-mode/sessions
```

## Testing with Postman

1. **Create POST Request**
   - URL: `http://localhost:3000/one-pad-mode/sessions`
   - Method: `POST`
   - Headers: `Content-Type: application/json`
   - Body: Use the JSON example above

2. **Get All Sessions**
   - URL: `http://localhost:3000/one-pad-mode/sessions`
   - Method: `GET`

## Next Steps

- Add data validation using `class-validator`
- Add error handling and custom exceptions
- Add pagination for GET endpoints
- Add filtering and sorting options
- Add authentication/authorization
- Add unit tests and e2e tests
