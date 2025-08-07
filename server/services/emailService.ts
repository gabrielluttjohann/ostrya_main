import createTransporter from "./emailTransporter";
import { SendMailOptions } from "nodemailer";

// Define the shape of the data for contact form and newsletter form
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface NewsletterFormData {
  floatingName: string;
  floatingPhone: string;
  floatingValue: string;
  floatingInput: string;
}

/**
 * Function to create mail options for sending a contact form email.
 *
 * This function generates the email options, including the recipient, subject,
 * and the body content for a contact form submission.
 *
 * @param {ContactFormData} data - The data from the contact form (name, email, phone, message).
 * @returns {SendMailOptions} - Email options configured for sending the contact form.
 */
const createContactMailOptions = ({
  name,
  email,
  phone,
  message,
}: ContactFormData): SendMailOptions => {
  return {
    from: `"${name}" <${process.env.EMAIL_USER}>`, // Server email used as sender
    replyTo: email, // User's email used for replies
    to: process.env.EMAIL_TO, // Admin email as recipient
    subject: `Nova mensagem de contato de ${name}`, // Email subject
    text: `
      Nome: ${name}
      E-mail: ${email}
      Telefone: ${phone}
      Mensagem: ${message}
    `,
  };
};

/**
 * Function to create mail options for newsletter subscription.
 *
 * This function generates the email options, including the recipient, subject,
 * and the body content for a newsletter subscription.
 *
 * @param {NewsletterFormData} data - The data from the newsletter form (name, phone, value, input).
 * @returns {SendMailOptions} - Email options configured for sending the newsletter subscription.
 */
const createNewsletterMailOptions = ({
  floatingName,
  floatingPhone,
  floatingValue,
  floatingInput,
}: NewsletterFormData): SendMailOptions => {
  return {
    from: `"${floatingName}" <${process.env.EMAIL_USER}>`,
    replyTo: floatingInput,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: "Novo cadastro na Newsletter",
    html: `
      <h3>Novo cadastro na Newsletter</h3>
      <p><strong>Nome:</strong> ${floatingName}</p>
      <p><strong>Telefone:</strong> ${floatingPhone}</p>
      <p><strong>Valor Aplicado:</strong> ${floatingValue}</p>
      <p><strong>Email:</strong> ${floatingInput}</p>
    `,
  };
};

/**
 * Generic function to send emails.
 *
 * Depending on the `type`, it either sends a contact form email or a newsletter email.
 * The `type` determines which set of mail options to use when sending the email.
 *
 * @param {ContactFormData | NewsletterFormData} data - The form data to be sent via email.
 * @param {string} [type="contact"] - The type of email ("contact" or "newsletter").
 * @returns {Promise<any>} - A promise that resolves with the result of sending the email.
 */
export const sendEmail = async (
  data: ContactFormData | NewsletterFormData,
  type: "contact" | "newsletter" = "contact"
): Promise<any> => {
  const transporter = createTransporter();
  let mailOptions: SendMailOptions;

  // Generate the appropriate mail options based on the email type
  if (type === "newsletter") {
    mailOptions = createNewsletterMailOptions(data as NewsletterFormData);
  } else {
    mailOptions = createContactMailOptions(data as ContactFormData);
  }

  try {
    // Debugging log to check the mail options
    console.log("Enviando e-mail com as seguintes opções:", mailOptions);
    const result = await transporter.sendMail(mailOptions);
    console.log("E-mail enviado com sucesso:", result);
    return result;
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    throw new Error("Falha no envio do e-mail");
  }
};
