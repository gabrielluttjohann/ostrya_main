export interface ContactInfo {
  icon: string;
  label: string;
  to: string;
  text: string;
}

export const contactInfo: ContactInfo[] = [
  {
    icon: "fal fa-phone",
    label: "Fale conosco",
    to: "tel:+555199984375",
    text: "+55 51 9998-4375",
  },
  {
    icon: "fal fa-envelope",
    label: "Email",
    to: "mailto:investimentos@ostrya.com.br",
    text: "investimentos@ostrya.com.br",
  },
];