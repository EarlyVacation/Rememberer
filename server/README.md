# Rememberer Server

Backend server for the Rememberer journaling app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Configure your environment variables in `.env`:
- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `EXPO_PUSH_TOKEN`: Your Expo push token

4. Start the server:
```bash
npm run dev  # Development mode with auto-reload
npm start    # Production mode
```

## Database Setup

### Local MongoDB
Install MongoDB locally and ensure it's running:
```bash
mongod
```

### MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string and add it to `.env`

## Project Structure

```
server/
├── src/
│   ├── index.js              # Main server file
│   ├── models/               # Database models
│   │   ├── Entry.js          # Journal entry model
│   │   └── Prompt.js         # Prompt model
│   ├── routes/               # API routes (to be added)
│   └── services/             # Business logic
│       └── notificationService.js  # Push notification handling
├── .env                      # Environment variables (not committed)
├── .env.example              # Example environment variables
└── package.json
```

## Default Prompts

You can seed the database with default prompts by running:
```bash
node scripts/seedPrompts.js  # (to be created)
```

## Testing

Test the server is running:
```bash
curl http://localhost:3000/health
```

## Scheduled Tasks

The notification service schedules daily prompts at 9:00 AM. You can modify the schedule in `src/services/notificationService.js`.
