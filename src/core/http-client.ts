import { WhatsMeowClientConfig, WhatsMeowError, ErrorCode } from '../types';

/**
 * HTTP Client for making API requests
 */
export class HttpClient {
  private baseUrl: string;
  private apiKey?: string;
  private timeout: number;
  private defaultHeaders: Record<string, string> = {};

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
    const url = this.buildUrl(endpoint, params);
    return this.request<T>(url, 'GET');
  }

  /**
   * Make HTTP POST request
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const url = this.buildUrl(endpoint, params);
    return this.request<T>(url, 'POST', data);
  }

  /**
   * Make HTTP PUT request
   */
  async put<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const url = this.buildUrl(endpoint, params);
    return this.request<T>(url, 'PUT', data);
  }

  /**
   * Make HTTP PATCH request
   */
  async patch<T = any>(
    endpoint: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    const url = this.buildUrl(endpoint, params);
    return this.request<T>(url, 'PATCH', data);
  }

  /**
   * Make HTTP DELETE request
   */
  async delete<T = any>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<T> {
    const url = this.buildUrl(endpoint, params);
    return this.request<T>(url, 'DELETE');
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
    data?: any
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const options: RequestInit = {
        method,
        headers: { ...this.defaultHeaders },
        signal: controller.signal,
      };

      if (data !== undefined) {
        if (data instanceof FormData) {
          // Don't set Content-Type for FormData (browser will set it with boundary)
          const headers = new Headers(options.headers as HeadersInit);
          headers.delete('Content-Type');
          options.headers = headers;
          options.body = data;
        } else {
          options.body = JSON.stringify(data);
        }
      }

      const response = await fetch(url, options);

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw await this.createError(response);
      }

      // Handle arraybuffer response
      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/octet-stream')) {
        return (await response.arrayBuffer()) as unknown as T;
      }

      // Handle JSON response
      if (contentType?.includes('application/json')) {
        const json = await response.json();
        return json as T;
      }

      // Handle text response
      const text = await response.text();
      return text as unknown as T;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof WhatsMeowError) {
        throw error;
      }

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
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
   * Create error from response
   */
  private async createError(response: Response): Promise<WhatsMeowError> {
    let errorData: any = {};

    try {
      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        errorData = await response.json();
      }
    } catch {
      // Ignore parsing errors
    }

    const status = response.status;
    let code = ErrorCode.UNKNOWN;
    let message = errorData.message || `HTTP ${status}: ${response.statusText}`;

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
