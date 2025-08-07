import dotenv from "dotenv";
dotenv.config(); // Load environment variables from .env file into process.env

import { startServer, configureExpressApp } from "./config/expressConfig"; // Import server setup functions

// Type for the port value, ensuring it is parsed as a number and defaults to 8080 if not provided
const PORT: number = parseInt(process.env.PORT as string, 10) || 8080;

/**
 * This function configures the Express application by calling `configureExpressApp`.
 * The configured Express app will handle routing, middleware, and any other setup related to Express.
 *
 * @returns {Express.Application} - Configured Express application instance
 */
const app = configureExpressApp();

/**
 * Starts the HTTP server using the configured Express application and the specified port.
 *
 * The server will listen for incoming HTTP requests on the defined port. The `startServer`
 * function encapsulates the server startup logic, allowing for separation of concerns
 * between server configuration and actual server execution.
 *
 * @param {Express.Application} app - The configured Express application
 * @param {number} port - The port on which the server will listen (default: 8080 if not set via environment variable)
 */
startServer(app, PORT);
