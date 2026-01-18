# Rememberer

A mobile journaling app that sends you daily prompts to write journal entries.

## Project Structure

```
Rememberer/
├── mobile/          # React Native mobile app
└── server/          # Node.js backend server
```

## Features

- Daily push notifications with journal prompts
- Write and save journal entries
- View past entries
- Multiple prompt categories (reflection, gratitude, goals, memories, creativity)

## Tech Stack

### Mobile App
- React Native 0.83.1
- Expo (for push notifications)
- React Navigation (for routing)

### Backend Server
- Node.js with Express
- MongoDB for data storage
- Expo Server SDK for push notifications
- node-cron for scheduled notifications

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- iOS Simulator (Mac) or Android Emulator
- Expo CLI

### Installation

1. Clone the repository
2. Install dependencies for both mobile and server

#### Server Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and other configuration
npm run dev
```

#### Mobile App Setup

```bash
cd mobile
npm install
npm start
```

Then follow the instructions to run on iOS or Android.

## Development Roadmap

### Phase 1 (Current - Basic Features)
- [x] Project setup
- [ ] Basic UI for journal entries
- [ ] Entry creation and viewing
- [ ] Push notification integration
- [ ] Daily prompt scheduling

### Phase 2 (Future)
- [ ] Custom notification schedules
- [ ] Prompt categories
- [ ] Search functionality
- [ ] Entry export

### Phase 3 (Future)
- [ ] Mood tracking
- [ ] Analytics and insights
- [ ] Streak tracking
- [ ] Cloud sync

## API Endpoints (Planned)

### Entries
- `POST /api/entries` - Create a new journal entry
- `GET /api/entries` - Get all entries for a user
- `GET /api/entries/:id` - Get a specific entry
- `DELETE /api/entries/:id` - Delete an entry

### Prompts
- `GET /api/prompts/daily` - Get today's prompt
- `GET /api/prompts` - Get all prompts
- `POST /api/prompts` - Create a new prompt (admin)

### Notifications
- `POST /api/notifications/register` - Register a push token
- `POST /api/notifications/test` - Send a test notification

## License

ISC
