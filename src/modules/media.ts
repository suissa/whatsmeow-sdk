import { InstanceOverride } from '../types';
import { HttpClient } from '../core/http-client';

/**
 * Media Module - Handles media upload and download
 * Based on whatsmeow's upload.go and download.go
 */
export class MediaModule {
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
   * Upload media file
   * @param file - File buffer or base64 string
   * @param mediaType - Media type (image, video, audio, document)
   * @param override - Optional instance override
   */
  async upload(
    file: string | Buffer,
    mediaType: MediaType,
    override?: InstanceOverride
  ): Promise<MediaUploadResult> {
    const instance = override?.instance || this.defaultInstance;
    const formData = new FormData();

    // Convert file to appropriate format
    if (typeof file === 'string') {
      // Base64 or URL
      formData.append('file', file);
    } else {
      // Buffer
      const blob = new Blob([file]);
      formData.append('file', blob);
    }

    formData.append('mediaType', mediaType);

    return this.http.post('/media/upload', formData, { instance });
  }

  /**
   * Upload image
   * @param file - Image file
   * @param override - Optional instance override
   */
  async uploadImage(
    file: string | Buffer,
    override?: InstanceOverride
  ): Promise<MediaUploadResult> {
    return this.upload(file, MediaType.IMAGE, override);
  }

  /**
   * Upload video
   * @param file - Video file
   * @param override - Optional instance override
   */
  async uploadVideo(
    file: string | Buffer,
    override?: InstanceOverride
  ): Promise<MediaUploadResult> {
    return this.upload(file, MediaType.VIDEO, override);
  }

  /**
   * Upload audio
   * @param file - Audio file
   * @param override - Optional instance override
   */
  async uploadAudio(
    file: string | Buffer,
    override?: InstanceOverride
  ): Promise<MediaUploadResult> {
    return this.upload(file, MediaType.AUDIO, override);
  }

  /**
   * Upload document
   * @param file - Document file
   * @param override - Optional instance override
   */
  async uploadDocument(
    file: string | Buffer,
    override?: InstanceOverride
  ): Promise<MediaUploadResult> {
    return this.upload(file, MediaType.DOCUMENT, override);
  }

  /**
   * Download media from message
   * @param message - Message object with media
   * @param override - Optional instance override
   */
  async download(
    message: any,
    override?: InstanceOverride
  ): Promise<Buffer> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post('/media/download', { message }, {
      instance,
      responseType: 'arraybuffer',
    });
  }

  /**
   * Download media as base64
   * @param message - Message object with media
   * @param override - Optional instance override
   */
  async downloadBase64(
    message: any,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.post('/media/downloadBase64', { message }, {
      instance,
    });
    return result.base64;
  }

  /**
   * Get media URL
   * @param mediaId - Media ID
   * @param override - Optional instance override
   */
  async getUrl(
    mediaId: string,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.get('/media/getUrl', {
      instance,
      mediaId,
    });
    return result.url;
  }

  /**
   * Delete media
   * @param mediaId - Media ID
   * @param override - Optional instance override
   */
  async delete(
    mediaId: string,
    override?: InstanceOverride
  ): Promise<any> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.delete('/media/delete', { instance, mediaId });
  }

  /**
   * Get media info
   * @param mediaId - Media ID
   * @param override - Optional instance override
   */
  async getInfo(
    mediaId: string,
    override?: InstanceOverride
  ): Promise<MediaInfo> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.get('/media/getInfo', { instance, mediaId });
  }

  /**
   * Convert media format
   * @param file - Media file
   * @param fromType - Source format
   * @param toType - Target format
   * @param override - Optional instance override
   */
  async convert(
    file: string | Buffer,
    fromType: MediaType,
    toType: MediaType,
    override?: InstanceOverride
  ): Promise<Buffer> {
    const instance = override?.instance || this.defaultInstance;
    return this.http.post(
      '/media/convert',
      { file, fromType, toType },
      { instance, responseType: 'arraybuffer' }
    );
  }

  /**
   * Get media size
   * @param file - Media file
   * @param override - Optional instance override
   */
  async getSize(
    file: string | Buffer,
    override?: InstanceOverride
  ): Promise<number> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.post('/media/getSize', { file }, {
      instance,
    });
    return result.size;
  }

  /**
   * Generate thumbnail for media
   * @param file - Media file
   * @param width - Thumbnail width
   * @param height - Thumbnail height
   * @param override - Optional instance override
   */
  async generateThumbnail(
    file: string | Buffer,
    width: number = 100,
    height: number = 100,
    override?: InstanceOverride
  ): Promise<string> {
    const instance = override?.instance || this.defaultInstance;
    const result = await this.http.post(
      '/media/generateThumbnail',
      { file, width, height },
      { instance }
    );
    return result.thumbnail;
  }
}

export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  DOCUMENT = 'document',
  STICKER = 'sticker',
}

export interface MediaUploadResult {
  url: string;
  mediaId: string;
  mediaKey: string;
  directPath: string;
  fileSha256: string;
  fileLength: number;
  mimetype: string;
}

export interface MediaInfo {
  id: string;
  url: string;
  mediaType: MediaType;
  mimetype: string;
  fileLength: number;
  uploadedAt: number;
  expiresAt?: number;
}
