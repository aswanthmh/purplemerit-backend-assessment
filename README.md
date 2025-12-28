# PurpleMerit Backend Assessment

## Overview
Backend for real-time collaborative workspace:
- Authentication (JWT)
- Project & Workspace management
- Real-time collaboration (Socket.io)
- Asynchronous job processing (BullMQ + Redis)
- Swagger docs at `/api/docs`

## Setup
1. Install dependencies:  
```bash
npm install
```
2. Create `.env` file in `src/` folder with these variables:
```
PORT=3000
JWT_SECRET=your_jwt_secret
```
3. Start server:  
```bash
npm run dev
```
4. Optional: Redis for jobs queue:  
```bash
docker run -p 6379:6379 redis
```

## API Endpoints
- **POST** `/api/auth/register`  
  Payload: `{ "email": "test@example.com", "password": "password" }`
- **POST** `/api/auth/login`  
  Payload: `{ "email": "test@example.com", "password": "password" }`
- **POST** `/api/projects`  
  Payload: `{ "name": "Project Name" }`
- **GET** `/api/projects`
- **POST** `/api/workspace`  
  Payload: `{ "name": "Workspace Name" }`
- **GET** `/api/workspace`
- **POST** `/api/jobs`  
  Payload: `{ "task": "Sample Task" }`

## WebSockets
- Connect to `http://localhost:3000` via Socket.io  
- Events:
  - `joinWorkspace`  
  - `leaveWorkspace`  
  - `fileChange`  
  - `cursorUpdate`

## Testing
- Run unit tests: `npm run test`
- Run integration tests: `npm run test:integration`

## Notes
- Redis is required for jobs queue  
- Swagger docs available at `/api/docs`  
- JWT_SECRET and PORT are environment variables and **should not be shared publicly**

