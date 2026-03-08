import { WhatsMeowClientConfig, WhatsMeowError, ErrorCode, InstanceOverride } from '../types';
import { request2http, asUrl, asMethod } from '../../packages/request2http/src/index.js';

/**
 * HTTP Client for making API requests
 */
export class HttpClient {
  private baseUrl: string;
  private apiKey?: string;
  private timeout: number;
  private defaultHeaders: Record<string, string> = {};
  private autoHeal: boolean = true;

  constructor(config: WhatsMeowClientConfig) {
    this.baseUrl = config.serverUrl.replace(/\/$/, '');
    this.apiKey = config.apiKey;
    this.timeout = config.timeout || 30000;

    if (config.apiKey) {
      this.defaultHeaders['Authorization'] = `Bearer ${config.apiKey}`;
    }

    this.defaultHeaders['Content-Type'] = 'application/json';
  }

  /**
   * Make HTTP GET request
   */
  async get<T = any>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<T> {
    const { responseType, ...queryParams } = params || {};
    const url = this.buildUrl(endpoint, queryParams);
    return this.request<T>(url, 'GET', undefined, { responseType });
  }

  /**
   * Make HTTP POST request
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const { responseType, ...queryParams } = params || {};
    const url = this.buildUrl(endpoint, queryParams);
    return this.request<T>(url, 'POST', data, { responseType });
  }

  /**
   * Make HTTP PUT request
   */
  async put<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const { responseType, ...queryParams } = params || {};
    const url = this.buildUrl(endpoint, queryParams);
    return this.request<T>(url, 'PUT', data, { responseType });
  }

  /**
   * Make HTTP PATCH request
   */
  async patch<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const { responseType, ...queryParams } = params || {};
    const url = this.buildUrl(endpoint, queryParams);
    return this.request<T>(url, 'PATCH', data, { responseType });
  }

  /**
   * Make HTTP DELETE request
   */
  async delete<T = any>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<T> {
    const { responseType, ...queryParams } = params || {};
    const url = this.buildUrl(endpoint, queryParams);
    return this.request<T>(url, 'DELETE', undefined, { responseType });
  }

  /**
   * Build URL with query parameters
   */
  private buildUrl(
    endpoint: string,
    params?: Record<string, any>
  ): string {
    const url = new URL(`${this.baseUrl}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  /**
   * Make HTTP request
   */
  private async request<T = any>(
    url: string,
    method: string,
    data?: any,
    options?: any
  ): Promise<T> {
    try {
      const response = await request2http<T>({
        url: asUrl(url),
        method: asMethod(method),
        headers: { ...this.defaultHeaders },
        data,
        timeout: this.timeout,
        autoHeal: this.autoHeal,
        responseType: options?.responseType || 'json',
      });

      return response.data;
    } catch (error: any) {
      if (error.status) {
        // request2http throws an error with status if available
        throw await this.createErrorFromResponse(error);
      }

      if (error instanceof Error) {
        if (error.name === 'AbortError' || error.message?.includes('timeout')) {
          throw new WhatsMeowError(
            ErrorCode.RATE_LIMITED,
            'Request timeout',
            { url, method }
          );
        }

        throw new WhatsMeowError(
          ErrorCode.UNKNOWN,
          error.message,
          { url, method }
        );
      }

      throw new WhatsMeowError(
        ErrorCode.UNKNOWN,
        'Unknown error occurred',
        { url, method }
      );
    }
  }

  /**
   * Create error from request2http error response
   */
  private async createErrorFromResponse(error: any): Promise<WhatsMeowError> {
    const status = error.status;
    let code = ErrorCode.UNKNOWN;
    const errorData = error.data || {};
    const message = errorData.message || error.message || `HTTP ${status}`;

    if (status === 401 || status === 403) {
      code = ErrorCode.AUTHENTICATION_FAILED;
    } else if (status === 404) {
      code = ErrorCode.INSTANCE_NOT_FOUND;
    } else if (status === 429) {
      code = ErrorCode.RATE_LIMITED;
    } else if (status >= 500) {
      code = ErrorCode.CONNECTION_FAILED;
    }

    return new WhatsMeowError(code, message, {
      status,
      ...errorData,
    });
  }

  /**
   * Enable/Disable auto-healing
   */
  setAutoHeal(enabled: boolean): void {
    this.autoHeal = enabled;
  }

  /**
   * Update API key
   */
  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
    this.defaultHeaders['Authorization'] = `Bearer ${apiKey}`;
  }

  /**
   * Update base URL
   */
  setBaseUrl(baseUrl: string): void {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  /**
   * Update timeout
   */
  setTimeout(timeout: number): void {
    this.timeout = timeout;
  }

  /**
   * Add custom header
   */
  addHeader(key: string, value: string): void {
    this.defaultHeaders[key] = value;
  }

  /**
   * Remove header
   */
  removeHeader(key: string): void {
    delete this.defaultHeaders[key];
  }
}
