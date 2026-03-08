import { WhatsMeowClientConfig, ConnectionEvent, ConnectionEventData } from '../types';
import { HttpClient } from '../core/http-client';
import { MessagesModule } from '../modules/messages';
import { ChatsModule } from '../modules/chats';
import { GroupsModule } from '../modules/groups';
import { ProfileModule } from '../modules/profile';
import { InstanceModule } from '../modules/instance';
import { PresenceModule } from '../modules/presence';
import { ReceiptsModule } from '../modules/receipts';
import { AppStateModule } from '../modules/appstate';
import { MediaModule } from '../modules/media';

/**
 * WhatsMeow TypeScript SDK Client
 *
 * A comprehensive SDK for interacting with the whatsmeow WhatsApp API.
 * Based on https://github.com/tulir/whatsmeow
 *
 * @example
 * ```typescript
 * import { WhatsMeowClient } from 'whatsmeow-sdk';
 *
 * const client = new WhatsMeowClient({
 *   serverUrl: 'http://localhost:8080',
 *   apiKey: 'your-api-key',
 *   instance: 'my-instance',
 * });
 *
 * // Send a message
 * await client.messages.sendText({
 *   number: '5511999999999',
 *   text: 'Hello from WhatsMeow!',
 * });
 * ```
 */
export class WhatsMeowClient {
  /** HTTP Client for API requests */
  private http: HttpClient;

  /** Default instance name */
  private defaultInstance?: string;

  /** Messages module */
  public messages: MessagesModule;

  /** Chats module */
  public chats: ChatsModule;

  /** Groups module */
  public groups: GroupsModule;

  /** Profile module */
  public profile: ProfileModule;

  /** Instance module */
  public instance: InstanceModule;

  /** Presence module */
  public presence: PresenceModule;

  /** Receipts module */
  public receipts: ReceiptsModule;

  /** AppState module */
  public appstate: AppStateModule;

  /** Media module */
  public media: MediaModule;

  /**
   * Create a new WhatsMeow client
   * @param config - Client configuration
   */
  constructor(config: WhatsMeowClientConfig) {
    this.http = new HttpClient(config);
    this.defaultInstance = config.instance;

    // Initialize all modules
    this.messages = new MessagesModule(this.http, this.defaultInstance);
    this.chats = new ChatsModule(this.http, this.defaultInstance);
    this.groups = new GroupsModule(this.http, this.defaultInstance);
    this.profile = new ProfileModule(this.http, this.defaultInstance);
    this.instance = new InstanceModule(this.http, this.defaultInstance);
    this.presence = new PresenceModule(this.http, this.defaultInstance);
    this.receipts = new ReceiptsModule(this.http, this.defaultInstance);
    this.appstate = new AppStateModule(this.http, this.defaultInstance);
    this.media = new MediaModule(this.http, this.defaultInstance);
  }

  /**
   * Set the default instance for all modules
   * @param instance - Instance name
   */
  setInstance(instance: string): void {
    this.defaultInstance = instance;

    // Update all modules
    this.messages.setDefaultInstance(instance);
    this.chats.setDefaultInstance(instance);
    this.groups.setDefaultInstance(instance);
    this.profile.setDefaultInstance(instance);
    this.instance.setDefaultInstance(instance);
    this.presence.setDefaultInstance(instance);
    this.receipts.setDefaultInstance(instance);
    this.appstate.setDefaultInstance(instance);
    this.media.setDefaultInstance(instance);
  }

  /**
   * Get the current default instance
   */
  getInstance(): string | undefined {
    return this.defaultInstance;
  }

  /**
   * Update API key
   * @param apiKey - New API key
   */
  setApiKey(apiKey: string): void {
    this.http.setApiKey(apiKey);
  }

  /**
   * Update server URL
   * @param serverUrl - New server URL
   */
  setServerUrl(serverUrl: string): void {
    this.http.setBaseUrl(serverUrl);
  }

  /**
   * Update request timeout
   * @param timeout - Timeout in milliseconds
   */
  setTimeout(timeout: number): void {
    this.http.setTimeout(timeout);
  }

  /**
   * Register event handler for connection events
   * @param event - Connection event type
   * @param handler - Event handler function
   *
   * @example
   * ```typescript
   * client.on(ConnectionEvent.QR, (data) => {
   *   console.log('QR Code:', data.data.code);
   * });
   *
   * client.on(ConnectionEvent.LOGGED_IN, () => {
   *   console.log('Successfully logged in!');
   * });
   * ```
   */
  on(event: ConnectionEvent, handler: (data: ConnectionEventData) => void): void {
    this.instance.on(event, handler);
  }

  /**
   * Remove event handler
   * @param event - Connection event type
   * @param handler - Event handler function
   */
  off(event: ConnectionEvent, handler: (data: ConnectionEventData) => void): void {
    this.instance.off(event, handler);
  }

  /**
   * Emit connection event
   * @param data - Event data
   */
  emit(data: ConnectionEventData): void {
    this.instance.emit(data);
  }

  /**
   * Health check - verify connection to server
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.http.get('/health');
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get SDK version
   */
  getVersion(): string {
    return '1.0.0';
  }

  /**
   * Get all available modules
   */
  getModules(): string[] {
    return [
      'messages',
      'chats',
      'groups',
      'profile',
      'instance',
      'presence',
      'receipts',
      'appstate',
      'media',
    ];
  }
}

export default WhatsMeowClient;
