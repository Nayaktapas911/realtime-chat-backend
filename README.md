# Real-Time One-to-One Chat Backend

## Tech Stack
- Node.js
- Socket.IO
- PostgreSQL
- JWT Authentication

## Features
- Socket authentication using JWT
- Real-time one-to-one chat
- Online / Offline user status
- Message persistence in PostgreSQL
- Chat history API

## Setup
1. Clone the repository
2. Run `npm install`
3. Create `.env` file
4. Start server using `npm start`

## Socket Events
- send_message
- receive_message

## APIs
- POST /api/auth/register
- POST /api/auth/login
- GET /api/chat/:userId