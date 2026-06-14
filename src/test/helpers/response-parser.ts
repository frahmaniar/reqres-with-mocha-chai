/**
 * Response wrapper for standardized API response handling
 * Improves: Code Readability, Error handling consistency
 */

export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  body: T;
  error?: string;
}

export class ResponseParser {
  /**
   * Parse chai-http response into standardized format
   */
  static parse(res: any): ApiResponse {
    return {
      success: res.status >= 200 && res.status < 300,
      statusCode: res.status,
      body: res.body,
      error: res.body?.error || res.body?._meta?.message
    };
  }

  /**
   * Check if response is successful (2xx)
   */
  static isSuccess(res: any): boolean {
    return res.status >= 200 && res.status < 300;
  }

  /**
   * Check if response indicates not found (404)
   */
  static isNotFound(res: any): boolean {
    return res.status === 404;
  }

  /**
   * Check if response indicates server error (5xx)
   */
  static isServerError(res: any): boolean {
    return res.status >= 500 && res.status < 600;
  }
}
