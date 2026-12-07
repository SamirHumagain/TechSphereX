import emailjs from "@emailjs/browser";

export const EMAILJS_SERVICE_ID = "service_hyuc2e9";
export const EMAILJS_PUBLIC_KEY = "Ke-BKRB8lMJcWnDmY";

export const EMAILJS_TEMPLATES = {
  CONTACT: "template_q24ur3c",
  IOT: "template_cclzequ",
  CAREER: "template_cclzequ",
};

/**
 * Send template parameters through EmailJS using the specified template ID.
 * @param {Record<string, unknown>} templateParams
 * @param {string} [templateId]
 */
export async function sendEmail(
  templateParams,
  templateId = EMAILJS_TEMPLATES.CONTACT
) {
  return emailjs.send(
    EMAILJS_SERVICE_ID,
    templateId,
    templateParams,
    { publicKey: EMAILJS_PUBLIC_KEY }
  );
}

/**
 * Send an HTML form (including file attachments) through EmailJS.
 * @param {HTMLFormElement} formElement
 * @param {string} [templateId]
 */
export async function sendFormEmail(
  formElement,
  templateId = EMAILJS_TEMPLATES.CONTACT
) {
  return emailjs.sendForm(
    EMAILJS_SERVICE_ID,
    templateId,
    formElement,
    { publicKey: EMAILJS_PUBLIC_KEY }
  );
}
