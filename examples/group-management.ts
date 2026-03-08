/**
 * Example: Group Management
 * This example shows how to manage WhatsApp groups
 */

import {
  WhatsMeowClient,
  ConnectionEvent,
} from '../src/index';

async function main() {
  const client = new WhatsMeowClient({
    serverUrl: process.env.WHATSMEOW_SERVER_URL || 'http://localhost:8080',
    instance: 'group-manager-bot',
  });

  client.on(ConnectionEvent.LOGGED_IN, async () => {
    console.log('✅ Logged in!');

    // Example 1: Create a group
    console.log('\n📝 Creating a group...');
    const group = await client.groups.create({
      subject: 'My Test Group',
      participants: ['5511999999999', '5511888888888'],
      description: 'Group created by the bot',
      restrict: false, // Allow all members to send messages
      announce: false, // Allow all members to edit group info
    });

    console.log('✅ Group created:', group.id);
    console.log('Group JID:', group.id);

    // Example 2: Update group subject
    console.log('\n✏️ Updating group subject...');
    await client.groups.updateSubject({
      groupJid: group.id,
      subject: 'Updated Group Name',
    });

    // Example 3: Update group description
    console.log('\n✏️ Updating group description...');
    await client.groups.updateDescription({
      groupJid: group.id,
      description: 'This is the updated description',
    });

    // Example 4: Get group info
    console.log('\n📋 Getting group info...');
    const groupInfo = await client.groups.findByJid({ jid: group.id });
    console.log('Group info:', groupInfo);

    // Example 5: Get group members
    console.log('\n👥 Getting group members...');
    const members = await client.groups.findMembers(group.id);
    console.log('Members:', members);

    // Example 6: Add new participant
    console.log('\n➕ Adding participant...');
    await client.groups.addParticipants(group.id, ['5511777777777']);

    // Example 7: Promote member to admin
    console.log('\n⬆️ Promoting member to admin...');
    await client.groups.promoteParticipants(group.id, ['5511999999999']);

    // Example 8: Get invite link
    console.log('\n🔗 Getting invite link...');
    const inviteLink = await client.groups.getInviteLink(group.id);
    console.log('Invite link:', inviteLink);

    // Example 9: Revoke invite link
    console.log('\n🔄 Revoking invite link...');
    await client.groups.revokeInviteCode({ groupJid: group.id });
    const newInviteLink = await client.groups.getInviteLink(group.id);
    console.log('New invite link:', newInviteLink);

    // Example 10: Send message to group
    console.log('\n💬 Sending message to group...');
    await client.messages.sendText({
      number: group.id.replace('@g.us', ''),
      text: 'Hello everyone! Welcome to the group! 👋',
    });

    // Example 11: Update group picture
    console.log('\n🖼️ Updating group picture...');
    await client.groups.updatePicture({
      groupJid: group.id,
      image: 'https://example.com/group-picture.jpg',
    });

    // Example 12: Leave group
    // console.log('\n🚪 Leaving group...');
    // await client.groups.leave({ groupJid: group.id });

    console.log('\n✅ All group operations completed!');
  });

  // Create and connect instance
  await client.instance.create({
    instanceName: 'group-manager-bot',
  });

  await client.instance.connect({
    instanceName: 'group-manager-bot',
  });

  await client.instance.waitForConnection('group-manager-bot', 60000);
}

main().catch(console.error);
