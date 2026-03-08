import {
  PresenceUpdate,
  MarkAsReadInput,
  ArchiveChatInput,
  DeleteMessageInput,
  UpdateMessageInput,
  FindMessagesInput,
  GetBase64FromMediaMessageInput,
  MessageResult,
  Chat,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Chats Module - Handles chat-related operations
 * Based on whatsmeow's message.go, presence.go, and appstate.go
 */
export class ChatsModule {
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
   * Check if numbers are registered on WhatsApp
   * @param numbers - Array of phone numbers to check
   * @param override - Optional instance override
   */
  async checkNumbers(
    numbers: string[],
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/checkNumbers', { numbers }, { instance });
  }

  /**
   * Find all chats
   * @param override - Optional instance override
   */
  async findAll(override?: InstanceOverride): Promise<Chat[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/chat/findAll', { instance });
  }

  /**
   * Update presence status (typing, recording, etc.)
   * @param data - Presence update data
   * @param override - Optional instance override
   */
  async updatePresence(
    data: PresenceUpdate,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/updatePresence', data, { instance });
  }

  /**
   * Mark messages as read
   * @param data - Mark as read input
   * @param override - Optional instance override
   */
  async markAsRead(
    data: MarkAsReadInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/markAsRead', data, { instance });
  }

  /**
   * Archive or unarchive a chat
   * @param data - Archive chat input
   * @param override - Optional instance override
   */
  async archive(
    data: ArchiveChatInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/archive', data, { instance });
  }

  /**
   * Delete a message
   * @param data - Delete message input
   * @param override - Optional instance override
   */
  async deleteMessage(
    data: DeleteMessageInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/deleteMessage', data, { instance });
  }

  /**
   * Find messages with filters
   * @param data - Find messages input
   * @param override - Optional instance override
   */
  async findMessages(
    data: FindMessagesInput,
    override?: InstanceOverride
  ): Promise<MessageResult> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/findMessages', data, { instance });
  }

  /**
   * Update a message (edit sent message)
   * @param data - Update message input
   * @param override - Optional instance override
   */
  async updateMessage(
    data: UpdateMessageInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/updateMessage', data, { instance });
  }

  /**
   * Get base64 encoded media from a message
   * @param data - Get base64 from media message input
   * @param override - Optional instance override
   */
  async getBase64FromMediaMessage(
    data: GetBase64FromMediaMessageInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/getBase64FromMediaMessage', data, {
      instance,
    });
  }

  /**
   * Fetch profile picture URL
   * @param number - Phone number
   * @param override - Optional instance override
   */
  async fetchProfilePicture(
    number: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/chat/fetchProfilePicture', {
      instance,
      number,
    });
  }

  /**
   * Find contacts
   * @param where - Filter criteria
   * @param override - Optional instance override
   */
  async findContacts(
    where?: Record<string, any>,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/chat/findContacts', { where }, { instance });
  }

  /**
   * Get chat by ID
   * @param chatId - Chat ID (JID)
   * @param override - Optional instance override
   */
  async findById(
    chatId: string,
    override?: InstanceOverride
  ): Promise<Chat> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/chat/findById', { instance, chatId });
  }

  /**
   * Pin or unpin a chat
   * @param chatId - Chat ID (JID)
   * @param pin - Whether to pin or unpin
   * @param override - Optional instance override
   */
  async pin(
    chatId: string,
    pin: boolean,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/chat/pin',
      { chatId, pin },
      { instance }
    );
  }

  /**
   * Mute or unmute a chat
   * @param chatId - Chat ID (JID)
   * @param mute - Whether to mute or unmute
   * @param duration - Duration in seconds (optional, 0 for unmute)
   * @param override - Optional instance override
   */
  async mute(
    chatId: string,
    mute: boolean,
    duration?: number,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/chat/mute',
      { chatId, mute, duration },
      { instance }
    );
  }

  /**
   * Send a read receipt for multiple messages
   * @param chatJid - Chat JID
   * @param messageIds - Array of message IDs to mark as read
   * @param override - Optional instance override
   */
  async sendReadReceipt(
    chatJid: string,
    messageIds: string[],
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/chat/sendReadReceipt',
      { chatJid, messageIds },
      { instance }
    );
  }

  /**
   * Request a retry for a failed message decryption
   * @param chatJid - Chat JID
   * @param messageId - Message ID that failed to decrypt
   * @param override - Optional instance override
   */
  async requestRetry(
    chatJid: string,
    messageId: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/chat/requestRetry',
      { chatJid, messageId },
      { instance }
    );
  }
}
