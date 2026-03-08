/**
 * Example: Basic Bot
 * This example shows how to create a simple WhatsApp bot using the WhatsMeow SDK
 */

import {
  WhatsMeowClient,
  ConnectionEvent,
  PresenceType,
} from '../src/index';

async function main() {
  // Create client
  const client = new WhatsMeowClient({
    serverUrl: process.env.WHATSMEOW_SERVER_URL || 'http://localhost:8080',
    apiKey: process.env.WHATSMEOW_API_KEY,
    instance: 'my-bot',
  });

  // Setup event handlers
  client.on(ConnectionEvent.QR, async (data) => {
    console.log('📱 Scan this QR code:');
    console.log(data.data.code);
    console.log('QR Code Base64:', data.data.base64);
  });

  client.on(ConnectionEvent.LOGGED_IN, async () => {
    console.log('✅ Successfully logged in!');

    // Set presence to available
    await client.presence.sendAvailable();
    console.log('Bot is now online!');
  });

  client.on(ConnectionEvent.LOGGED_OUT, () => {
    console.log('❌ Logged out');
  });

  client.on(ConnectionEvent.CONNECTION_UPDATE, (data) => {
    console.log('🔄 Connection status:', data.data.status);
  });

  try {
    // Create instance
    console.log('Creating instance...');
    await client.instance.create({
      instanceName: 'my-bot',
    });

    // Connect and wait for QR code
    console.log('Connecting...');
    await client.instance.connect({ instanceName: 'my-bot' });

    // Wait for connection (60 seconds timeout)
    console.log('Waiting for connection...');
    await client.instance.waitForConnection('my-bot', 60000);

    console.log('✅ Bot is ready!');

    // Example: Send a message
    // await client.messages.sendText({
    //   number: '5511999999999',
    //   text: 'Hello from WhatsMeow TS SDK! 🤖',
    // });

    // Example: Send an image
    // await client.messages.sendImage({
    //   number: '5511999999999',
    //   image: 'https://example.com/image.jpg',
    //   caption: 'Check out this image!',
    // });

    // Example: Create a group
    // const group = await client.groups.create({
    //   subject: 'My Group',
    //   participants: ['5511999999999'],
    //   description: 'Group created by bot',
    // });
    // console.log('Group created:', group);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the bot
main().catch(console.error);
