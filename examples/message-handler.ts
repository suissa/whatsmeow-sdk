/**
 * Example: Message Handler
 * This example shows how to handle incoming messages
 */

import {
  WhatsMeowClient,
  ConnectionEvent,
  WebhookEvent,
} from '../src/index';

async function main() {
  const client = new WhatsMeowClient({
    serverUrl: process.env.WHATSMEOW_SERVER_URL || 'http://localhost:8080',
    instance: 'message-handler-bot',
  });

  // Handle QR code
  client.on(ConnectionEvent.QR, (data) => {
    console.log('📱 QR Code:', data.data.code);
  });

  // Handle login
  client.on(ConnectionEvent.LOGGED_IN, async () => {
    console.log('✅ Logged in!');

    // Send a test message
    await client.messages.sendText({
      number: '5511999999999',
      text: 'Bot is online! Send me a message.',
    });
  });

  // Create and connect instance
  await client.instance.create({
    instanceName: 'message-handler-bot',
  });

  await client.instance.connect({
    instanceName: 'message-handler-bot',
  });

  await client.instance.waitForConnection('message-handler-bot', 60000);

  console.log('🤖 Bot is ready to handle messages!');

  // Note: To handle incoming messages, you need to set up a webhook
  // or poll for messages using the chats.findMessages method

  // Example: Poll for new messages every 5 seconds
  setInterval(async () => {
    try {
      const result = await client.chats.findMessages({
        where: { fromMe: false },
        limit: 10,
      });

      if (result.messages.length > 0) {
        console.log(`📨 Found ${result.messages.length} new messages`);

        for (const message of result.messages) {
          console.log('Message:', message);

          // Auto-reply to messages
          if (message.content?.toLowerCase().includes('hello')) {
            await client.messages.sendText({
              number: message.remoteJid.split('@')[0],
              text: 'Hello! How can I help you?',
            });
          }

          // Mark as read
          await client.chats.markAsRead({
            remoteJid: message.remoteJid,
            fromMe: false,
            id: message.id,
          });
        }
      }
    } catch (error) {
      console.error('Error polling messages:', error);
    }
  }, 5000);
}

main().catch(console.error);
