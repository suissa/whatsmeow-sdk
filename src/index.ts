/**
 * WhatsMeow TypeScript SDK
 *
 * A comprehensive TypeScript SDK for the whatsmeow WhatsApp API.
 * Based on https://github.com/tulir/whatsmeow
 *
 * @packageDocumentation
 */

// Main client
export { WhatsMeowClient } from './core/client';
export default WhatsMeowClient;

// HTTP Client
export { HttpClient } from './core/http-client';

// Modules
export { MessagesModule } from './modules/messages';
export { ChatsModule } from './modules/chats';
export { GroupsModule } from './modules/groups';
export { ProfileModule } from './modules/profile';
export { InstanceModule } from './modules/instance';
export { PresenceModule } from './modules/presence';
export { ReceiptsModule } from './modules/receipts';
export { AppStateModule } from './modules/appstate';
export { MediaModule, MediaType } from './modules/media';

// Types
export * from './types';
