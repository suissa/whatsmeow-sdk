/**
 * WhatsMeow TypeScript SDK - Types and Interfaces
 * Based on https://github.com/tulir/whatsmeow
 */

// ==================== Client Configuration ====================
export interface WhatsMeowClientConfig {
  serverUrl: string;
  apiKey?: string;
  instance?: string;
  timeout?: number;
}

export interface InstanceOverride {
  instance?: string;
}

// ==================== Message Types ====================
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  DOCUMENT = 'document',
  STICKER = 'sticker',
  CONTACT = 'contact',
  LOCATION = 'location',
  REACTION = 'reaction',
  BUTTON = 'button',
  LIST = 'list',
  TEMPLATE = 'template',
  LINK = 'link',
}

export interface BaseMessage {
  number: string;
  messageId?: string;
}

export interface TextMessage extends BaseMessage {
  text: string;
  mentions?: string[];
  quotedMessageId?: string;
}

export interface ImageMessage extends BaseMessage {
  image: string; // URL or base64
  caption?: string;
  mentions?: string[];
  quotedMessageId?: string;
}

export interface VideoMessage extends BaseMessage {
  video: string; // URL or base64
  caption?: string;
  mentions?: string[];
  quotedMessageId?: string;
}

export interface AudioMessage extends BaseMessage {
  audio: string; // URL or base64
  ptt?: boolean; // Push-to-talk (voice message)
  quotedMessageId?: string;
}

export interface DocumentMessage extends BaseMessage {
  document: string; // URL or base64
  fileName: string;
  caption?: string;
  mimetype?: string;
  quotedMessageId?: string;
}

export interface StickerMessage extends BaseMessage {
  sticker: string; // URL or base64
  quotedMessageId?: string;
}

export interface ContactMessage extends BaseMessage {
  contacts: Contact[];
}

export interface Contact {
  displayName: string;
  vcard: string;
}

export interface LocationMessage extends BaseMessage {
  latitude: number;
  longitude: number;
  name?: string;
  address?: string;
}

export interface ReactionMessage {
  remoteJid: string;
  fromMe: boolean;
  id: string;
  reaction: string;
}

export interface Button {
  buttonId: string;
  buttonText: {
    displayText: string;
  };
  type: number;
}

export interface ButtonMessage extends BaseMessage {
  text: string;
  footer?: string;
  title: string;
  buttons: Button[];
}

export interface ListRow {
  rowId: string;
  title: string;
  description: string;
}

export interface ListSection {
  title: string;
  rows: ListRow[];
}

export interface ListMessage extends BaseMessage {
  title: string;
  description?: string;
  footer?: string;
  buttonText: string;
  sections: ListSection[];
}

export type SendMessageInput =
  | TextMessage
  | ImageMessage
  | VideoMessage
  | AudioMessage
  | DocumentMessage
  | StickerMessage
  | ContactMessage
  | LocationMessage
  | ReactionMessage
  | ButtonMessage
  | ListMessage;

// ==================== Chat Types ====================
export interface Chat {
  id: string;
  name?: string;
  isGroup: boolean;
  lastMessageTime?: number;
  unreadCount?: number;
  archived: boolean;
  pinned: boolean;
  muteEndTime?: number;
}

export interface MessageQuery {
  remoteJid?: string;
  fromMe?: boolean;
  id?: string;
  limit?: number;
}

export interface MessageResult {
  messages: MessageData[];
  total: number;
  page: number;
  offset: number;
}

export interface MessageData {
  id: string;
  remoteJid: string;
  fromMe: boolean;
  timestamp: number;
  messageType: MessageType;
  content: any;
  status: MessageStatus;
}

export enum MessageStatus {
  PENDING = 'pending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  FAILED = 'failed',
}

export interface PresenceUpdate {
  number: string;
  presence: PresenceType;
  delay?: number;
}

export enum PresenceType {
  AVAILABLE = 'available',
  UNAVAILABLE = 'unavailable',
  COMPOSING = 'composing',
  RECORDING = 'recording',
  PAUSED = 'paused',
}

export interface MarkAsReadInput {
  remoteJid: string;
  fromMe: boolean;
  id: string;
}

export interface ArchiveChatInput {
  remoteJid: string;
  archive: boolean;
}

export interface DeleteMessageInput {
  remoteJid: string;
  fromMe: boolean;
  id: string;
}

export interface UpdateMessageInput {
  remoteJid: string;
  fromMe: boolean;
  id: string;
  text: string;
}

export interface FindMessagesInput {
  where?: {
    remoteJid?: string;
    fromMe?: boolean;
  };
  offset?: number;
  page?: number;
  limit?: number;
}

export interface MediaMessage {
  url?: string;
  mimetype?: string;
  fileSha256?: string;
  fileLength?: number;
  mediaKey?: string;
  caption?: string;
}

export interface GetBase64FromMediaMessageInput {
  message: MessageData;
  convertToMp4?: boolean;
}

// ==================== Group Types ====================
export interface Group {
  id: string;
  subject: string;
  subjectOwner?: string;
  subjectTime?: number;
  creation?: number;
  owner?: string;
  desc?: string;
  descOwner?: string;
  descId?: string;
  restrict?: boolean;
  announce?: boolean;
  isCommunity?: boolean;
  isCommunityAnnounce?: boolean;
  linkedParent?: string;
  participantVersionID?: string;
  participants: GroupParticipant[];
}

export interface GroupParticipant {
  id: string;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

export interface CreateGroupInput {
  subject: string;
  participants: string[];
  description?: string;
  restrict?: boolean;
  announce?: boolean;
}

export interface UpdateGroupSubjectInput {
  groupJid: string;
  subject: string;
}

export interface UpdateGroupDescriptionInput {
  groupJid: string;
  description: string;
}

export interface UpdateGroupPictureInput {
  groupJid: string;
  image: string;
}

export interface UpdateGroupMembersInput {
  groupJid: string;
  action: 'add' | 'remove' | 'promote' | 'demote';
  participants: string[];
}

export interface LeaveGroupInput {
  groupJid: string;
}

export interface FetchInviteCodeInput {
  groupJid: string;
}

export interface RevokeInviteCodeInput {
  groupJid: string;
}

export interface AcceptInviteCodeInput {
  inviteCode: string;
}

export interface FindByInviteCodeInput {
  code: string;
}

export interface FindByJidInput {
  jid: string;
}

export interface FindGroupsInput {
  withParticipants?: boolean;
}

// ==================== Profile Types ====================
export interface Profile {
  id: string;
  name?: string;
  status?: string;
  pictureUrl?: string;
}

export interface BusinessProfile {
  id: string;
  description: string;
  email?: string;
  websites?: string[];
  category?: string;
  address?: string;
}

export interface UpdateNameInput {
  name: string;
}

export interface UpdateStatusInput {
  status: string;
}

export interface UpdatePictureInput {
  picture: string;
}

export enum PrivacySettingType {
  LAST_SEEN = 'last',
  STATUS = 'status',
  PROFILE = 'profile',
  READ_RECEIPTS = 'readreceipts',
  GROUP_ADD = 'groupadd',
  CALL_ADD = 'calladd',
}

export interface PrivacySettings {
  last: PrivacySettingValue;
  status: PrivacySettingValue;
  profile: PrivacySettingValue;
  readreceipts: PrivacySettingValue;
  groupadd: PrivacySettingValue;
  calladd: PrivacySettingValue;
}

export enum PrivacySettingValue {
  ALL = 'all',
  CONTACTS = 'contacts',
  CONTACT_BLACKLIST = 'contact_blacklist',
  NONE = 'nobody',
}

export interface UpdatePrivacySettingsInput {
  last?: PrivacySettingValue;
  status?: PrivacySettingValue;
  profile?: PrivacySettingValue;
  readreceipts?: PrivacySettingValue;
  groupadd?: PrivacySettingValue;
  calladd?: PrivacySettingValue;
}

// ==================== Instance Types ====================
export interface Instance {
  id: string;
  name: string;
  status: InstanceStatus;
  createdAt: number;
  updatedAt: number;
}

export enum InstanceStatus {
  CREATED = 'created',
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
  LOGGED_OUT = 'logged_out',
}

export interface CreateInstanceInput {
  instanceName: string;
  token?: string;
}

export interface ConnectInstanceInput {
  instanceName: string;
}

export interface ConnectionStateInput {
  instanceName: string;
}

export interface LogoutInstanceInput {
  instanceName: string;
}

export interface RestartInstanceInput {
  instanceName: string;
}

export interface DeleteInstanceInput {
  instanceName: string;
}

export interface SetPresenceInput {
  instanceName: string;
  presence: PresenceType;
}

export interface QRCode {
  base64: string;
  code: string;
}

// ==================== Receipt Types ====================
export enum ReceiptType {
  READ = 'read',
  READ_SELF = 'read-self',
  DELIVERY = 'delivery',
  DELIVERY_SELF = 'delivery-self',
  SERVER_ACK = 'server-ack',
  PLAYER_ACK = 'player-ack',
}

export interface SendReceiptInput {
  chatJid: string;
  messageIds: string[];
  type: ReceiptType;
}

// ==================== AppState Types ====================
export enum AppStateName {
  CRITICAL_BLOCK = 'critical_block',
  CRITICAL_UNBLOCK_KEY = 'critical_unblock_key',
  REGULAR_HIGH = 'regular_high',
  REGULAR_LOW = 'regular_low',
  REGULAR = 'regular',
}

export interface SyncAppStateInput {
  stateName: AppStateName;
  fullSync?: boolean;
}

export interface AppStateResult {
  version: number;
  hash: string;
  operations: AppStateOperation[];
}

export interface AppStateOperation {
  action: 'set' | 'remove';
  index: string[];
  value?: any;
}

// ==================== Connection Events ====================
export enum ConnectionEvent {
  OPEN = 'open',
  CLOSE = 'close',
  LOGGED_IN = 'logged-in',
  LOGGED_OUT = 'logged-out',
  CONNECTING = 'connecting',
  DISCONNECTED = 'disconnected',
  QR = 'qr',
  PAIR_SUCCESS = 'pair-success',
}

export interface ConnectionEventData {
  event: ConnectionEvent;
  instance: string;
  data?: any;
}

export type ConnectionEventHandler = (data: ConnectionEventData) => void;

// ==================== Webhook Types ====================
export enum WebhookEvent {
  MESSAGES_UPSERT = 'messages.upsert',
  MESSAGES_UPDATE = 'messages.update',
  MESSAGES_DELETE = 'messages.delete',
  CONNECTION_UPDATE = 'connection.update',
  CONTACTS_UPSERT = 'contacts.upsert',
  CONTACTS_UPDATE = 'contacts.update',
  QRCODE_UPDATED = 'qrcode.updated',
  CALL = 'call',
  GROUPS_UPSERT = 'groups.upsert',
  GROUPS_UPDATE = 'groups.update',
  GROUP_PARTICIPANTS_UPDATE = 'group-participants.update',
  PRESENCE_UPDATE = 'presence.update',
  CHATS_UPSERT = 'chats.upsert',
  CHATS_UPDATE = 'chats.update',
  CHATS_DELETE = 'chats.delete',
}

export interface WebhookConfig {
  url: string;
  webhook_by_events?: boolean;
  events?: WebhookEvent[];
}

export interface WebhookPayload {
  event: WebhookEvent;
  instance: string;
  data: any;
}

// ==================== API Response Types ====================
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
  };
}

// ==================== Error Types ====================
export class WhatsMeowError extends Error {
  code: string;
  details?: any;

  constructor(code: string, message: string, details?: any) {
    super(message);
    this.name = 'WhatsMeowError';
    this.code = code;
    this.details = details;
  }
}

export enum ErrorCode {
  CONNECTION_FAILED = 'CONNECTION_FAILED',
  AUTHENTICATION_FAILED = 'AUTHENTICATION_FAILED',
  INSTANCE_NOT_FOUND = 'INSTANCE_NOT_FOUND',
  MESSAGE_SEND_FAILED = 'MESSAGE_SEND_FAILED',
  MESSAGE_NOT_FOUND = 'MESSAGE_NOT_FOUND',
  GROUP_NOT_FOUND = 'GROUP_NOT_FOUND',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  MEDIA_UPLOAD_FAILED = 'MEDIA_UPLOAD_FAILED',
  MEDIA_DOWNLOAD_FAILED = 'MEDIA_DOWNLOAD_FAILED',
  RATE_LIMITED = 'RATE_LIMITED',
  INVALID_INPUT = 'INVALID_INPUT',
  UNKNOWN = 'UNKNOWN',
}
