# Chess Arena - Real-Time Multiplayer Chess

A professional real-time multiplayer chess application built with React, Node.js, and Socket.IO.

## Features

- Real-time multiplayer chess with WebSockets
- Room-based matchmaking with shareable codes and links
- Full chess rules validation (castling, en passant, promotion, etc.)
- Server-side move validation
- Responsive design for mobile, tablet, and desktop
- Dark mode by default with modern UI
- Move history, captured pieces, and material advantage
- Draw offers and resignation
- Sound effects for moves, captures, and checks
- Smooth animations with Framer Motion
- Toast notifications
- Reconnection support

## Tech Stack

**Frontend:**
- React 18
- Vite
- TailwindCSS
- Framer Motion
- Zustand (state management)
- Socket.IO Client
- chess.js (move validation)
- react-hot-toast

**Backend:**
- Node.js
- Express
- Socket.IO
- chess.js

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Start both client and server in development mode
npm run dev
```

The client will be available at `http://localhost:5173` and the server at `http://localhost:3001`.

## Manual Start

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install

# Start server (from server directory)
cd server && npm run dev

# Start client (from client directory)
cd client && npm run dev
```

## Environment Variables

### Client (`.env`)
```
VITE_SOCKET_URL=http://localhost:3001
```

### Server (`.env`)
```
PORT=3001
CLIENT_URL=http://localhost:5173
```

## Deployment

### Netlify/Vercel (Frontend)
1. Build the client: `cd client && npm run build`
2. Deploy the `client/dist` folder
3. Set `VITE_SOCKET_URL` to your production server URL

### Backend Deployment
Deploy the `server` folder to any Node.js hosting platform (Railway, Render, Heroku, etc.)

## How to Play

1. Click "Create Game" to start a new room
2. Share the room code or link with your opponent
3. Your opponent clicks "Join Game" and enters the code
4. White moves first - click a piece to see legal moves, then click a destination
5. Use the Draw button to offer a draw, or Resign to forfeit

## Project Structure

```
chess-multiplayer/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom hooks
│   │   ├── store/          # Zustand store
│   │   ├── utils/          # Utilities (sounds, pieces)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── public/
├── server/                 # Node.js backend
│   └── src/
│       ├── game/           # Game logic
│       ├── sockets/        # Socket handlers
│       └── index.js
└── shared/                 # Shared constants
```
