import {
  TextMessage,
  ImageMessage,
  VideoMessage,
  AudioMessage,
  DocumentMessage,
  StickerMessage,
  ContactMessage,
  LocationMessage,
  ReactionMessage,
  ButtonMessage,
  ListMessage,
  SendMessageInput,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Messages Module - Handles all message-related operations
 * Based on whatsmeow's send.go and message.go
 */
export class MessagesModule {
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
   * Send a text message
   * @param data - Text message data
   * @param override - Optional instance override
   */
  async sendText(
    data: TextMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendText', data, { instance });
  }

  /**
   * Send an image message
   * @param data - Image message data
   * @param override - Optional instance override
   */
  async sendImage(
    data: ImageMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendImage', data, { instance });
  }

  /**
   * Send a video message
   * @param data - Video message data
   * @param override - Optional instance override
   */
  async sendVideo(
    data: VideoMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendVideo', data, { instance });
  }

  /**
   * Send an audio message
   * @param data - Audio message data
   * @param override - Optional instance override
   */
  async sendAudio(
    data: AudioMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendAudio', data, { instance });
  }

  /**
   * Send a document message
   * @param data - Document message data
   * @param override - Optional instance override
   */
  async sendDocument(
    data: DocumentMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendDocument', data, { instance });
  }

  /**
   * Send a sticker message
   * @param data - Sticker message data
   * @param override - Optional instance override
   */
  async sendSticker(
    data: StickerMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendSticker', data, { instance });
  }

  /**
   * Send a contact message
   * @param data - Contact message data
   * @param override - Optional instance override
   */
  async sendContact(
    data: ContactMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendContact', data, { instance });
  }

  /**
   * Send a location message
   * @param data - Location message data
   * @param override - Optional instance override
   */
  async sendLocation(
    data: LocationMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendLocation', data, { instance });
  }

  /**
   * Send a reaction to a message
   * @param data - Reaction message data
   * @param override - Optional instance override
   */
  async sendReaction(
    data: ReactionMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendReaction', data, { instance });
  }

  /**
   * Send a button message
   * @param data - Button message data
   * @param override - Optional instance override
   */
  async sendButton(
    data: ButtonMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendButton', data, { instance });
  }

  /**
   * Send a list message
   * @param data - List message data
   * @param override - Optional instance override
   */
  async sendList(
    data: ListMessage,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/sendList', data, { instance });
  }

  /**
   * Send a generic message (auto-detects type)
   * @param data - Message data
   * @param override - Optional instance override
   */
  async send(data: SendMessageInput, override?: InstanceOverride): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/message/send', data, { instance });
  }
}
