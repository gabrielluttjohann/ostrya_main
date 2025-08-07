import { Request, Response } from "express";
import { sendEmail } from "../services/emailService"; 

/**
 * Handles the submission of the newsletter form by sending the collected information via email.
 *
 * This function:
 * 1. Extracts form data (name, phone, value, email) from the request body.
 * 2. Sends the extracted data using the `sendEmail` service function with the "newsletter" template.
 * 3. If the email is successfully sent, responds with a 200 status code and a success message.
 * 4. If an error occurs during the email process, it returns a 500 status code and an error message.
 *
 * @param {Request} req - The Express request object containing form data in the body.
 * @param {Response} res - The Express response object used to send the HTTP response.
 * @returns {Promise<void>}
 */
export const sendNewsletterForm = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { floatingName, floatingPhone, floatingValue, floatingInput } =
    req.body;

  try {
    // Attempt to send the newsletter email
    await sendEmail(
      { floatingName, floatingPhone, floatingValue, floatingInput },
      "newsletter"
    );
    // Send success response if email is sent
    res.status(200).json({ success: "E-mail enviado com sucesso." });
  } catch (error) {
    // Send error response if email sending fails
    res.status(500).json({ error: "Falha ao enviar e-mail." });
  }
};
