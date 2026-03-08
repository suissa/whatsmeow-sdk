import {
  Group,
  CreateGroupInput,
  UpdateGroupSubjectInput,
  UpdateGroupDescriptionInput,
  UpdateGroupPictureInput,
  UpdateGroupMembersInput,
  LeaveGroupInput,
  FetchInviteCodeInput,
  RevokeInviteCodeInput,
  AcceptInviteCodeInput,
  FindByInviteCodeInput,
  FindByJidInput,
  FindGroupsInput,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Groups Module - Handles all group-related operations
 * Based on whatsmeow's group.go
 */
export class GroupsModule {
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
   * Create a new group
   * @param data - Create group input
   * @param override - Optional instance override
   */
  async create(
    data: CreateGroupInput,
    override?: InstanceOverride
  ): Promise<Group> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/create', data, { instance });
  }

  /**
   * Find all groups
   * @param withParticipants - Include participant details
   * @param override - Optional instance override
   */
  async findAll(
    withParticipants?: boolean,
    override?: InstanceOverride
  ): Promise<Group[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/group/findAll', {
      instance,
      withParticipants: withParticipants || false,
    });
  }

  /**
   * Find group by invite code
   * @param data - Find by invite code input
   * @param override - Optional instance override
   */
  async findByInviteCode(
    data: FindByInviteCodeInput,
    override?: InstanceOverride
  ): Promise<Group> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/group/findByInviteCode', {
      instance,
      code: data.code,
    });
  }

  /**
   * Find group by JID
   * @param data - Find by JID input
   * @param override - Optional instance override
   */
  async findByJid(
    data: FindByJidInput,
    override?: InstanceOverride
  ): Promise<Group> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/group/findByJid', {
      instance,
      jid: data.jid,
    });
  }

  /**
   * Update group subject (name)
   * @param data - Update group subject input
   * @param override - Optional instance override
   */
  async updateSubject(
    data: UpdateGroupSubjectInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/updateSubject', data, { instance });
  }

  /**
   * Update group description
   * @param data - Update group description input
   * @param override - Optional instance override
   */
  async updateDescription(
    data: UpdateGroupDescriptionInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/updateDescription', data, { instance });
  }

  /**
   * Update group picture
   * @param data - Update group picture input
   * @param override - Optional instance override
   */
  async updatePicture(
    data: UpdateGroupPictureInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/updatePicture', data, { instance });
  }

  /**
   * Update group members (add, remove, promote, demote)
   * @param data - Update group members input
   * @param override - Optional instance override
   */
  async updateMembers(
    data: UpdateGroupMembersInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/updateMembers', data, { instance });
  }

  /**
   * Add participants to group
   * @param groupJid - Group JID
   * @param participants - Array of participant JIDs
   * @param override - Optional instance override
   */
  async addParticipants(
    groupJid: string,
    participants: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.updateMembers(
      { groupJid, action: 'add', participants },
      override
    );
  }

  /**
   * Remove participants from group
   * @param groupJid - Group JID
   * @param participants - Array of participant JIDs
   * @param override - Optional instance override
   */
  async removeParticipants(
    groupJid: string,
    participants: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.updateMembers(
      { groupJid, action: 'remove', participants },
      override
    );
  }

  /**
   * Promote participants to admin
   * @param groupJid - Group JID
   * @param participants - Array of participant JIDs
   * @param override - Optional instance override
   */
  async promoteParticipants(
    groupJid: string,
    participants: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.updateMembers(
      { groupJid, action: 'promote', participants },
      override
    );
  }

  /**
   * Demote admins to regular members
   * @param groupJid - Group JID
   * @param participants - Array of participant JIDs
   * @param override - Optional instance override
   */
  async demoteParticipants(
    groupJid: string,
    participants: string[],
    override?: InstanceOverride
  ): Promise<any> {
    return this.updateMembers(
      { groupJid, action: 'demote', participants },
      override
    );
  }

  /**
   * Find group members
   * @param groupJid - Group JID
   * @param override - Optional instance override
   */
  async findMembers(
    groupJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/group/findMembers', { instance, groupJid });
  }

  /**
   * Leave a group
   * @param data - Leave group input
   * @param override - Optional instance override
   */
  async leave(
    data: LeaveGroupInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/leave', data, { instance });
  }

  /**
   * Fetch group invite code
   * @param data - Fetch invite code input
   * @param override - Optional instance override
   */
  async fetchInviteCode(
    data: FetchInviteCodeInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/fetchInviteCode', data, { instance });
  }

  /**
   * Revoke group invite code
   * @param data - Revoke invite code input
   * @param override - Optional instance override
   */
  async revokeInviteCode(
    data: RevokeInviteCodeInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/revokeInviteCode', data, { instance });
  }

  /**
   * Accept group invite code
   * @param data - Accept invite code input
   * @param override - Optional instance override
   */
  async acceptInviteCode(
    data: AcceptInviteCodeInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/group/acceptInviteCode', data, { instance });
  }

  /**
   * Get group settings
   * @param groupJid - Group JID
   * @param override - Optional instance override
   */
  async getSettings(
    groupJid: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/group/getSettings', { instance, groupJid });
  }

  /**
   * Update group settings (restrict, announce)
   * @param groupJid - Group JID
   * @param restrict - Whether only admins can send messages
   * @param announce - Whether only admins can edit group info
   * @param override - Optional instance override
   */
  async updateSettings(
    groupJid: string,
    restrict?: boolean,
    announce?: boolean,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/group/updateSettings',
      { groupJid, restrict, announce },
      { instance }
    );
  }

  /**
   * Get group invite link
   * @param groupJid - Group JID
   * @param override - Optional instance override
   */
  async getInviteLink(
    groupJid: string,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/group/getInviteLink', {
      instance,
      groupJid,
    });
    return result.inviteLink;
  }

  /**
   * Set group photo from URL
   * @param groupJid - Group JID
   * @param imageUrl - Image URL
   * @param override - Optional instance override
   */
  async setPhotoFromUrl(
    groupJid: string,
    imageUrl: string,
    override?: InstanceOverride
  ): Promise<any> {
    return this.updatePicture({ groupJid, image: imageUrl }, override);
  }
}
