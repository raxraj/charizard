/**
 * @module customErrorMiddleware
 * Custom global exception handling middleware for Strapi to prevent exposing internal details.
 */

import type { Context, Next } from 'koa';

/**
 * Middleware that catches all unhandled exceptions and formats the response
 * to be generic and safe for public clients (M4 fix).
 */
const customErrorMiddleware = () => {
  return async (ctx: Context, next: Next) => {
    try {
      await next();
    } catch (err: any) {
      // In a real environment, we would log 'err' fully to a dedicated logging service (e.g., Sentry/ELK).
      console.error(
        '[middleware] Global Error Handler caught an uncaught exception:',
        err
      );

      // Always return 500 for unexpected errors
      const statusCode = 500;
      let clientMessage = 'Internal Server Error';

      // Check if the error is already structured and safe, otherwise assume generic failure.
      if (err && err.isOperational) {
        // If it's a known operational error, we might pass through specific codes/messages here.
        // For this fix, we mandate a generic fallback for safety.
        clientMessage = 'Operation failed due to internal service issues.';
      }

      // Set the response status and body to be non-informative to the client.
      ctx.status = statusCode;
      ctx.body = {
        error: 'Internal Error',
        message: clientMessage,
        code: statusCode,
      };
    }
  };
};

export default customErrorMiddleware;
