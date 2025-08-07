import express, { Express, Request, Response } from "express";
import cors from "cors";

// Import routes and middlewares
import FormRoutes from "../routes/formRoutes";
import {
  corsOptions,
  customCorsMiddleware,
} from "../middlewares/corsMiddleware";

/**
 * Configures the middlewares for the Express application.
 *
 * This function adds middleware that will handle:
 * - Parsing incoming JSON requests
 * - Cross-Origin Resource Sharing (CORS) with specified options
 * - Custom CORS logic (if any) via `customCorsMiddleware`.
 *
 * @param {Express} app - The Express application instance
 */
const configureMiddlewares = (app: Express): void => {
  app.use(express.json()); // Automatically parses incoming JSON requests
  app.use(cors(corsOptions)); // Configures CORS using provided options
  app.use(customCorsMiddleware); // Applies any additional custom CORS logic
};

/**
 * Configures the routes for the Express application.
 *
 * This function defines:
 * - A base route ("/") that returns a simple status message
 * - Additional routes, such as contact and newsletter routes, imported from `formRoutes`.
 *
 * @param {Express} app - The Express application instance
 */
const configureRoutes = (app: Express): void => {
  app.get("/", (req: Request, res: Response) => {
    res.send("Servidor está rodando.");
  });

  // Adds contact and newsletter routes
  app.use(FormRoutes); // Make sure FormRoutes is correctly imported and defined
};

/**
 * Sets up the Express application with middleware and routes, then returns the app instance.
 *
 * This is the main function to configure and initialize the Express application.
 *
 * @returns {Express} - Configured Express application instance
 */
const configureExpressApp = (): Express => {
  const app = express();

  // Configure middlewares and routes
  configureMiddlewares(app);
  configureRoutes(app);

  return app;
};

/**
 * Starts the server on the specified port and listens for incoming connections.
 *
 * @param {Express} app - The configured Express application
 * @param {number} port - The port number on which the server should listen
 */
const startServer = (app: Express, port: number): void => {
  app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
  });
};

export { configureExpressApp, startServer };
