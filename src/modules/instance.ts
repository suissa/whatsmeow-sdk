import {
  Instance,
  CreateInstanceInput,
  ConnectInstanceInput,
  ConnectionStateInput,
  LogoutInstanceInput,
  RestartInstanceInput,
  DeleteInstanceInput,
  SetPresenceInput,
  InstanceStatus,
  QRCode,
  PresenceType,
  InstanceOverride,
  ConnectionEventHandler,
  ConnectionEvent,
  ConnectionEventData,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Instance Module - Handles instance lifecycle and connection management
 * Based on whatsmeow's client.go, pair.go, and connectionevents.go
 */
export class InstanceModule {
  private http: HttpClient;
  private defaultInstance?: string;
  private eventHandlers: Map<ConnectionEvent, ConnectionEventHandler[]> =
    new Map();

  constructor(http: HttpClient, defaultInstance?: string) {
    this.http = http;
    this.defaultInstance = defaultInstance;
  }

  /**
   * Set default instance for this module
   */
  setDefaultInstance(instance: string): void {
    this.defaultInstance = instance;
  }

  /**
   * Get default instance
   */
  getDefaultInstance(): string | undefined {
    return this.defaultInstance;
  }

  /**
   * Create a new instance
   * @param data - Create instance input
   */
  async create(data: CreateInstanceInput): Promise<Instance> {
    const result = await this.http.post('/instance/create', data);
    if (result.instance) {
      this.defaultInstance = result.instance.name;
    }
    return result.instance;
  }

  /**
   * Connect an instance (generates QR code)
   * @param data - Connect instance input
   */
  async connect(data: ConnectInstanceInput): Promise<QRCode> {
    const instance = data.instanceName || this.defaultInstance;
    return this.http.post('/instance/connect', { instanceName: instance });
  }

  /**
   * Get connection state
   * @param data - Connection state input
   */
  async connectionState(
    data?: ConnectionStateInput
  ): Promise<{ status: InstanceStatus }> {
    const instance = data?.instanceName || this.defaultInstance;
    return this.http.get('/instance/connectionState', { instance });
  }

  /**
   * Logout from instance
   * @param data - Logout instance input
   */
  async logout(data?: LogoutInstanceInput): Promise<any> {
    const instance = data?.instanceName || this.defaultInstance;
    return this.http.post('/instance/logout', { instanceName: instance });
  }

  /**
   * Restart instance
   * @param data - Restart instance input
   */
  async restart(data?: RestartInstanceInput): Promise<any> {
    const instance = data?.instanceName || this.defaultInstance;
    return this.http.post('/instance/restart', { instanceName: instance });
  }

  /**
   * Delete instance
   * @param data - Delete instance input
   */
  async delete(data?: DeleteInstanceInput): Promise<any> {
    const instance = data?.instanceName || this.defaultInstance;
    return this.http.delete('/instance/delete', { instanceName: instance });
  }

  /**
   * Fetch all instances
   */
  async fetchAll(): Promise<Instance[]> {
    return this.http.get('/instance/fetchAll');
  }

  /**
   * Set presence for instance
   * @param data - Set presence input
   */
  async setPresence(data: SetPresenceInput): Promise<any> {
    const instance = data.instanceName || this.defaultInstance;
    return this.http.post('/instance/setPresence', {
      instanceName: instance,
      presence: data.presence,
    });
  }

  /**
   * Get QR code for pairing
   * @param instanceName - Instance name
   */
  async getQRCode(instanceName?: string): Promise<QRCode> {
    const instance = instanceName || this.defaultInstance;
    return this.http.get('/instance/qrCode', { instance });
  }

  /**
   * Check if instance is connected
   * @param instanceName - Instance name
   */
  async isConnected(instanceName?: string): Promise<boolean> {
    const instance = instanceName || this.defaultInstance;
    if (!instance) {
      throw new Error('No instance specified');
    }
    
    const state = await this.connectionState({ instanceName: instance });
    return state.status === InstanceStatus.CONNECTED;
  }

  /**
   * Wait for connection
   * @param instanceName - Instance name
   * @param timeout - Timeout in milliseconds
   */
  async waitForConnection(
    instanceName?: string,
    timeout: number = 60000
  ): Promise<void> {
    const instance = instanceName || this.defaultInstance;
    if (!instance) {
      throw new Error('No instance specified');
    }
    
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      const state = await this.connectionState({ instanceName: instance });
      if (state.status === InstanceStatus.CONNECTED) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    throw new Error('Connection timeout');
  }

  /**
   * Register event handler for connection events
   * @param event - Connection event type
   * @param handler - Event handler function
   */
  on(event: ConnectionEvent, handler: ConnectionEventHandler): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, []);
    }
    this.eventHandlers.get(event)!.push(handler);
  }

  /**
   * Remove event handler
   * @param event - Connection event type
   * @param handler - Event handler function
   */
  off(event: ConnectionEvent, handler: ConnectionEventHandler): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  /**
   * Emit connection event
   * @param data - Event data
   */
  emit(data: ConnectionEventData): void {
    const handlers = this.eventHandlers.get(data.event);
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  }

  /**
   * Get instance info
   * @param instanceName - Instance name
   */
  async getInfo(instanceName?: string): Promise<Instance> {
    const instance = instanceName || this.defaultInstance;
    return this.http.get('/instance/info', { instance });
  }

  /**
   * Set instance as default
   * @param instanceName - Instance name
   */
  setAsDefault(instanceName: string): void {
    this.defaultInstance = instanceName;
  }
}
