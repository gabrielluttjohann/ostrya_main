import { Request, Response } from "express";
import { sendEmail } from "../services/emailService"; 

/**
 * Handles the submission of the contact form by validating input and sending an email.
 *
 * This function:
 * 1. Extracts the name, email, phone, and message from the request body.
 * 2. Validates the required fields. If any are missing, it returns a 400 status code with an error message.
 * 3. Attempts to send an email using the `sendEmail` service function.
 * 4. If successful, responds with a 200 status code and a success message.
 * 5. If there is an error during email sending, logs the error and responds with a 500 status code.
 *
 * @param {Request} req - The Express request object, containing the form data in the body
 * @param {Response} res - The Express response object, used to send the HTTP response
 * @returns {Promise<void>}
 */
export const sendContactForm = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { name, email, phone, message } = req.body;

  // Validate that all fields are provided
  if (!name || !email || !phone || !message) {
    res.status(400).json({ error: "Todos os campos são obrigatórios." });
    return;
  }

  try {
    // Attempt to send the contact email
    await sendEmail({ name, email, phone, message }, "contact");
    res.status(200).json({ success: "E-mail enviado com sucesso." });
  } catch (error) {
    console.error("Erro ao enviar o e-mail de contato:", error); // Log the error for debugging
    res.status(500).json({ error: "Falha ao enviar e-mail." });
  }
};
