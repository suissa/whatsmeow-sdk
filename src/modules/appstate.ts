import {
  AppStateName,
  SyncAppStateInput,
  AppStateResult,
  InstanceOverride,
} from '../types';
import { HttpClient } from '../core/http-client';

/**
 * AppState Module - Handles application state synchronization
 * Based on whatsmeow's appstate.go
 */
export class AppStateModule {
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
   * Sync app state
   * @param data - Sync app state input
   * @param override - Optional instance override
   */
  async sync(
    data: SyncAppStateInput,
    override?: InstanceOverride
  ): Promise<AppStateResult> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/appstate/sync', data, { instance });
  }

  /**
   * Get app state info
   * @param stateName - State name
   * @param override - Optional instance override
   */
  async getInfo(
    stateName: AppStateName,
    override?: InstanceOverride
  ): Promise<AppStateInfo> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/getInfo', {
      instance,
      stateName,
    });
  }

  /**
   * Fetch all app states
   * @param override - Optional instance override
   */
  async fetchAll(
    override?: InstanceOverride
  ): Promise<AppStateInfo[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/fetchAll', { instance });
  }

  /**
   * Set app state value
   * @param stateName - State name
   * @param index - State index
   * @param value - State value
   * @param override - Optional instance override
   */
  async set(
    stateName: AppStateName,
    index: string[],
    value: any,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/appstate/set',
      { stateName, index, value },
      { instance }
    );
  }

  /**
   * Remove app state value
   * @param stateName - State name
   * @param index - State index
   * @param override - Optional instance override
   */
  async remove(
    stateName: AppStateName,
    index: string[],
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/appstate/remove',
      { stateName, index },
      { instance }
    );
  }

  /**
   * Get contacts from app state
   * @param override - Optional instance override
   */
  async getContacts(
    override?: InstanceOverride
  ): Promise<any[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/getContacts', { instance });
  }

  /**
   * Get chat settings from app state
   * @param override - Optional instance override
   */
  async getChatSettings(
    override?: InstanceOverride
  ): Promise<any[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/getChatSettings', { instance });
  }

  /**
   * Get labels from app state
   * @param override - Optional instance override
   */
  async getLabels(
    override?: InstanceOverride
  ): Promise<any[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/getLabels', { instance });
  }

  /**
   * Get label associations from app state
   * @param override - Optional instance override
   */
  async getLabelAssociations(
    override?: InstanceOverride
  ): Promise<any[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/appstate/getLabelAssociations', { instance });
  }

  /**
   * Perform full sync of all app states
   * @param override - Optional instance override
   */
  async fullSync(
    override?: InstanceOverride
  ): Promise<AppStateResult[]> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/appstate/fullSync', {}, { instance });
  }
}

export interface AppStateInfo {
  name: AppStateName;
  version: number;
  hash: string;
  lastIndex: number;
  updatedAt: number;
}
