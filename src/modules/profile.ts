import {
  Profile,
  BusinessProfile,
  UpdateNameInput,
  UpdateStatusInput,
  UpdatePictureInput,
  PrivacySettings,
  UpdatePrivacySettingsInput,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Profile Module - Handles profile and privacy settings
 * Based on whatsmeow's user.go and privacysettings.go
 */
export class ProfileModule {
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
   * Fetch user profile
   * @param number - Phone number
   * @param override - Optional instance override
   */
  async fetchProfile(
    number: string,
    override?: InstanceOverride
  ): Promise<Profile> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/profile/fetchProfile', { instance, number });
  }

  /**
   * Fetch business profile
   * @param number - Phone number
   * @param override - Optional instance override
   */
  async fetchBusinessProfile(
    number: string,
    override?: InstanceOverride
  ): Promise<BusinessProfile> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/profile/fetchBusinessProfile', {
      instance,
      number,
    });
  }

  /**
   * Update profile name
   * @param data - Update name input
   * @param override - Optional instance override
   */
  async updateName(
    data: UpdateNameInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/updateName', data, { instance });
  }

  /**
   * Update profile status (about)
   * @param data - Update status input
   * @param override - Optional instance override
   */
  async updateStatus(
    data: UpdateStatusInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/updateStatus', data, { instance });
  }

  /**
   * Update profile picture
   * @param data - Update picture input
   * @param override - Optional instance override
   */
  async updatePicture(
    data: UpdatePictureInput,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/updatePicture', data, { instance });
  }

  /**
   * Remove profile picture
   * @param override - Optional instance override
   */
  async removePicture(override?: InstanceOverride): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.delete('/profile/removePicture', { instance });
  }

  /**
   * Fetch privacy settings
   * @param override - Optional instance override
   */
  async fetchPrivacySettings(
    override?: InstanceOverride
  ): Promise<PrivacySettings> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/profile/fetchPrivacySettings', { instance });
  }

  /**
   * Update privacy settings
   * @param data - Update privacy settings input
   * @param override - Optional instance override
   */
  async updatePrivacySettings(
    data: UpdatePrivacySettingsInput,
    override?: InstanceOverride
  ): Promise<PrivacySettings> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/updatePrivacySettings', data, {
      instance,
    });
  }

  /**
   * Check if a user is registered on WhatsApp
   * @param number - Phone number
   * @param override - Optional instance override
   */
  async isRegisteredUser(
    number: string,
    override?: InstanceOverride
  ): Promise<boolean> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/profile/isRegisteredUser', {
      instance,
      number,
    });
    return result.registered;
  }

  /**
   * Get user's about (status message)
   * @param number - Phone number
   * @param override - Optional instance override
   */
  async fetchAbout(
    number: string,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/profile/fetchAbout', {
      instance,
      number,
    });
    return result.about;
  }

  /**
   * Get user's profile picture URL
   * @param number - Phone number
   * @param preview - Get preview size
   * @param override - Optional instance override
   */
  async getProfilePictureUrl(
    number: string,
    preview?: boolean,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/profile/getProfilePictureUrl', {
      instance,
      number,
      preview: preview || false,
    });
    return result.url;
  }

  /**
   * Check current user's phone number
   * @param override - Optional instance override
   */
  async checkCurrentUser(override?: InstanceOverride): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/profile/checkCurrentUser', {
      instance,
    });
    return result.phoneNumber;
  }

  /**
   * Put push name (user's display name)
   * @param name - Display name
   * @param override - Optional instance override
   */
  async putPushName(
    name: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/putPushName', { name }, { instance });
  }

  /**
   * Get contact list
   * @param override - Optional instance override
   */
  async getContactList(
    override?: InstanceOverride
  ): Promise<any[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/profile/getContactList', { instance });
  }

  /**
   * Put contact list
   * @param contacts - Array of contacts
   * @param override - Optional instance override
   */
  async putContactList(
    contacts: Array<{ jid: string; firstName?: string; fullName?: string }>,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/profile/putContactList', { contacts }, { instance });
  }

  /**
   * Block or unblock a user
   * @param jid - User JID
   * @param block - Whether to block or unblock
   * @param override - Optional instance override
   */
  async updateBlockStatus(
    jid: string,
    block: boolean,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/profile/updateBlockStatus',
      { jid, block },
      { instance }
    );
  }

  /**
   * Get blocklist
   * @param override - Optional instance override
   */
  async getBlocklist(
    override?: InstanceOverride
  ): Promise<string[]> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/profile/getBlocklist', { instance });
    return result.blocked;
  }
}
