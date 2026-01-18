const { Expo } = require('expo-server-sdk');
const cron = require('node-cron');
const Prompt = require('../models/Prompt');

const expo = new Expo();

// Store user push tokens (in production, store these in database)
const userPushTokens = new Map();

// Register a user's push token
function registerPushToken(userId, pushToken) {
  if (Expo.isExpoPushToken(pushToken)) {
    userPushTokens.set(userId, pushToken);
    return true;
  }
  return false;
}

// Send a notification to a user
async function sendNotification(pushToken, prompt) {
  if (!Expo.isExpoPushToken(pushToken)) {
    console.error(`Push token ${pushToken} is not a valid Expo push token`);
    return;
  }

  const message = {
    to: pushToken,
    sound: 'default',
    title: 'Time to reflect',
    body: prompt,
    data: { prompt },
  };

  try {
    const ticket = await expo.sendPushNotificationsAsync([message]);
    console.log('Notification sent:', ticket);
    return ticket;
  } catch (error) {
    console.error('Error sending notification:', error);
  }
}

// Send daily prompts to all users
async function sendDailyPrompts() {
  try {
    // Get a random active prompt
    const prompts = await Prompt.find({ isActive: true });
    if (prompts.length === 0) {
      console.log('No active prompts available');
      return;
    }

    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

    // Send to all registered users
    const notifications = [];
    for (const [userId, pushToken] of userPushTokens.entries()) {
      notifications.push(sendNotification(pushToken, randomPrompt.text));
    }

    await Promise.all(notifications);
    console.log(`Sent ${notifications.length} daily prompts`);
  } catch (error) {
    console.error('Error sending daily prompts:', error);
  }
}

// Schedule daily notifications (9 AM every day)
function scheduleDailyNotifications() {
  cron.schedule('0 9 * * *', sendDailyPrompts);
  console.log('Daily notifications scheduled for 9:00 AM');
}

module.exports = {
  registerPushToken,
  sendNotification,
  sendDailyPrompts,
  scheduleDailyNotifications,
};
