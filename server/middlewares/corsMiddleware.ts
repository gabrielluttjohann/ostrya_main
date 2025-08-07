import cors, { CorsOptions } from "cors";
import { Request, Response, NextFunction } from "express";

/**
 * Configures the CORS options to specify allowed origins, methods, headers, and credentials policy.
 *
 * The function sets:
 * - Allowed origins: Restricts access to specific domains.
 * - Allowed methods: Specifies the HTTP methods allowed (GET, POST, OPTIONS).
 * - Allowed headers: Specifies headers allowed in requests.
 * - Credentials: Indicates whether credentials such as cookies can be included.
 * - optionsSuccessStatus: Sets the status code for successful OPTIONS requests.
 *
 * @returns {CorsOptions} - CORS configuration object
 */
const configureCorsOptions = (): CorsOptions => {
  return {
    origin: ["https://www.ostrya.com.br", "https://ostrya.com.br"],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    optionsSuccessStatus: 200,
  };
};

/**
 * Checks whether the provided origin is allowed by comparing it with a list of allowed origins.
 *
 * @param {string | undefined} origin - The origin to check.
 * @returns {boolean} - Returns true if the origin is allowed, otherwise false.
 */
const isOriginAllowed = (origin: string | undefined): boolean => {
  const allowedOrigins = ["https://www.ostrya.com.br", "https://ostrya.com.br"];
  return !!origin && allowedOrigins.includes(origin);
};

/**
 * Sets CORS headers for the response based on the allowed origin.
 *
 * This function configures the following headers:
 * - Access-Control-Allow-Origin: Specifies which origin is allowed to access the resource.
 * - Access-Control-Allow-Headers: Defines the allowed request headers.
 * - Access-Control-Allow-Methods: Specifies the allowed HTTP methods.
 *
 * @param {Response} res - The Express response object.
 * @param {string} origin - The allowed origin for the response.
 */
const setCorsHeaders = (res: Response, origin: string): void => {
  res.header("Access-Control-Allow-Origin", origin);
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
};

/**
 * Custom CORS middleware that dynamically sets the CORS headers based on the request origin.
 *
 * The middleware:
 * 1. Checks if the request origin is allowed.
 * 2. Sets appropriate CORS headers if the origin is allowed.
 * 3. Handles pre-flight OPTIONS requests by sending a success status (200).
 *
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function in the stack.
 */
const customCorsMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const origin = req.headers.origin;

  if (isOriginAllowed(origin)) {
    setCorsHeaders(res, origin as string);
  }

  // Handle pre-flight OPTIONS requests
  if (req.method === "OPTIONS") {
    res.sendStatus(200); // Send 200 status for OPTIONS request
    return; // Explicit return to satisfy the void return type
  }

  next(); // Continue to the next middleware if not OPTIONS
};

// Exporting CORS configuration and middleware
export const corsOptions = configureCorsOptions();
export { customCorsMiddleware };
