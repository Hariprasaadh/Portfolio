// EmailJS ids are public by design (they ship in the browser bundle). Override per environment
// with VITE_EMAILJS_* variables; the fallbacks are the production values.
const env = import.meta.env;

export const emailjsConfig = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || "service_st6rkc6",
  templateId: env.VITE_EMAILJS_TEMPLATE_ID || "template_0gyif1o",
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || "YzCE_cIzWhmnMzFT1",
};
