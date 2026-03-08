import { ReceiptType, SendReceiptInput, InstanceOverride } from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Receipts Module - Handles message receipts (read, delivery, etc.)
 * Based on whatsmeow's receipt.go
 */
export class ReceiptsModule {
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
   * Send a receipt (read, delivery, etc.)
   * @param data - Send receipt input
   * @param override - Optional instance override
   */
  async send(
    data: SendReceiptInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/receipt/send', data, { instance });
  }

  /**
   * Send read receipt for messages
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendRead(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.READ },
      override
    );
  }

  /**
   * Send delivery receipt for messages
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendDelivery(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.DELIVERY },
      override
    );
  }

  /**
   * Send read receipt for self
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendReadSelf(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.READ_SELF },
      override
    );
  }

  /**
   * Send delivery receipt for self
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendDeliverySelf(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.DELIVERY_SELF },
      override
    );
  }

  /**
   * Send server acknowledgment receipt
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendServerAck(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.SERVER_ACK },
      override
    );
  }

  /**
   * Mark message as played (for voice messages)
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs
   * @param override - Optional instance override
   */
  async sendPlayed(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.send(
      { chatJid, messageIds, type: ReceiptType.PLAYER_ACK },
      override
    );
  }

  /**
   * Get receipt status for a message
   * @param chatJid - Chat JID
   * @param messageId - Message ID
   * @param override - Optional instance override
   */
  async getStatus(
    chatJid: string,
    messageId: string,
    override?: InstanceOverride
  ): Promise<ReceiptStatus> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/receipt/getStatus', {
      instance,
      chatJid,
      messageId,
    });
  }

  /**
   * Get all receipts for a message
   * @param chatJid - Chat JID
   * @param messageId - Message ID
   * @param override - Optional instance override
   */
  async getAll(
    chatJid: string,
    messageId: string,
    override?: InstanceOverride
  ): Promise<Receipt[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/receipt/getAll', {
      instance,
      chatJid,
      messageId,
    });
  }
}

export interface Receipt {
  jid: string;
  timestamp: number;
  type: ReceiptType;
}

export interface ReceiptStatus {
  delivered: boolean;
  read: boolean;
  deliveredTo: string[];
  readBy: string[];
  timestamp: number;
}
