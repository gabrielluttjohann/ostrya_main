import nodemailer, { Transporter } from "nodemailer";

/**
 * Creates a nodemailer transporter for sending emails.
 *
 * This function sets up a transporter using SMTP details provided via environment variables.
 * The SMTP host, port, and authentication credentials are loaded from `process.env`.
 *
 * @returns {Transporter} - A nodemailer transporter object configured for sending emails.
 */
const createTransporter = (): Transporter => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com", // Ensure SMTP host is correct
    port: Number(process.env.EMAIL_PORT) || 587, // Default port for TLS
    secure: process.env.EMAIL_SECURE === "true", // "true" for SSL (465), "false" for TLS (587)
    auth: {
      user: process.env.EMAIL_USER, // Email for SMTP authentication
      pass: process.env.EMAIL_PASS, // Password or application-specific token for SMTP
    },
  });
};

export default createTransporter;
