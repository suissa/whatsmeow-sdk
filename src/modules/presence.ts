import {
  PresenceType,
  PresenceUpdate,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Presence Module - Handles presence and typing notifications
 * Based on whatsmeow's presence.go
 */
export class PresenceModule {
  private http: HttpClient;
  private defaultInstance?: string;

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
   * Send presence update
   * @param data - Presence update data
   * @param override - Optional instance override
   */
  async update(
    data: PresenceUpdate,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/presence/update', data, { instance });
  }

  /**
   * Send typing notification
   * @param chatJid - Chat JID
   * @param override - Optional instance override
   */
  async sendTyping(
    chatJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/sendTyping',
      { chatJid, presence: PresenceType.COMPOSING },
      { instance }
    );
  }

  /**
   * Send recording notification
   * @param chatJid - Chat JID
   * @param override - Optional instance override
   */
  async sendRecording(
    chatJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/sendRecording',
      { chatJid, presence: PresenceType.RECORDING },
      { instance }
    );
  }

  /**
   * Send paused (stopped typing/recording)
   * @param chatJid - Chat JID
   * @param override - Optional instance override
   */
  async sendPaused(
    chatJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/sendPaused',
      { chatJid, presence: PresenceType.PAUSED },
      { instance }
    );
  }

  /**
   * Send available presence
   * @param override - Optional instance override
   */
  async sendAvailable(override?: InstanceOverride): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/sendAvailable',
      { presence: PresenceType.AVAILABLE },
      { instance }
    );
  }

  /**
   * Send unavailable presence
   * @param override - Optional instance override
   */
  async sendUnavailable(override?: InstanceOverride): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/sendUnavailable',
      { presence: PresenceType.UNAVAILABLE },
      { instance }
    );
  }

  /**
   * Set presence with delay
   * @param chatJid - Chat JID
   * @param presence - Presence type
   * @param delay - Delay in milliseconds
   * @param override - Optional instance override
   */
  async setWithDelay(
    chatJid: string,
    presence: PresenceType,
    delay: number = 1000,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/presence/setWithDelay',
      { chatJid, presence, delay },
      { instance }
    );
  }

  /**
   * Clear presence
   * @param chatJid - Chat JID
   * @param override - Optional instance override
   */
  async clear(
    chatJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/presence/clear', { chatJid }, { instance });
  }

  /**
   * Subscribe to presence updates for a contact
   * @param jid - Contact JID
   * @param override - Optional instance override
   */
  async subscribe(
    jid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/presence/subscribe', { jid }, { instance });
  }

  /**
   * Unsubscribe from presence updates for a contact
   * @param jid - Contact JID
   * @param override - Optional instance override
   */
  async unsubscribe(
    jid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/presence/unsubscribe', { jid }, { instance });
  }

  /**
   * Get presence status for a contact
   * @param jid - Contact JID
   * @param override - Optional instance override
   */
  async getStatus(
    jid: string,
    override?: InstanceOverride
  ): Promise<PresenceStatus> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/presence/getStatus', {
      instance,
      jid,
    });
  }
}

export interface PresenceStatus {
  jid: string;
  presence: PresenceType;
  lastSeen?: number;
}
