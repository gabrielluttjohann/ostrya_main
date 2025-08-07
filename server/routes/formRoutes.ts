import { Router } from "express";
import { sendContactForm } from "../controllers/contactFormController";
import { sendNewsletterForm } from "../controllers/newsletterFormController";

// Create an instance of Express Router
const router = Router();

/**
 * POST route for submitting the contact form.
 *
 * This route handles form submissions to `/contact`, and it uses the `sendContactForm`
 * controller function to process the form data and send an email.
 */
router.post("/contact", sendContactForm); // Handles POST requests to /contact

/**
 * POST route for submitting the newsletter form.
 *
 * This route handles form submissions to `/send`, and it uses the `sendNewsletterForm`
 * controller function to process the form data and send an email.
 */
router.post("/send", sendNewsletterForm); // Handles POST requests to /send

// Export the router instance for use in the app
export default router;
