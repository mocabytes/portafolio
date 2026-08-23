import type { Lang } from "@/i18n/lang";

export interface ContactText {
  form: {
    title: string;
    subtitle: string;
    description: string;
    fields: {
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
    };
    submit: string;
    submitting: string;
    sent: string;
    sendAnother: string;
    error: string;
  };
  info: {
    contactTitle: string;
    availabilityTitle: string;
    cvTitle: string;
    cvDownload: string;
    socialTitle: string;
    copied: string;
    copyEmail: string;
  };
  validation: {
    required: string;
    invalidEmail: string;
    messageMin: string;
    messageMax: (max: number) => string;
  };
  success: string;
  errorDefault: string;
}

export const MESSAGE_MAX = 1000;
export const MESSAGE_MIN = 10;

export const CONTACT_TEXT: Record<Lang, ContactText> = {
  es: {
    form: {
      title: "Contacto",
      subtitle: "¡Trabajemos juntos!",
      description: "Escríbeme y me pondré en contacto contigo lo antes posible.",
      fields: {
        name: {
          label: "Nombre",
          placeholder: "Nombre completo",
        },
        email: {
          label: "Email",
          placeholder: "tu@correo.com",
        },
        message: {
          label: "Mensaje",
          placeholder: "¡Hola, Maria! Te escribo porque...",
        },
      },
      submit: "Enviar",
      submitting: "Enviando...",
      sent: "¡Mensaje enviado con éxito!",
      sendAnother: "Enviar otro mensaje",
      error: "Error al enviar",
    },
    info: {
      contactTitle: "Información de contacto",
      availabilityTitle: "Disponibilidad",
      cvTitle: "Curriculum",
      cvDownload: "Descargar CV",
      socialTitle: "Social",
      copied: "Copiado",
      copyEmail: "Copiar email al portapapeles",
    },
    validation: {
      required: "Todos los campos son obligatorios.",
      invalidEmail: "Ingresa un correo válido.",
      messageMin: "El mensaje debe tener como mínimo 10 caracteres.",
      messageMax: (max: number) => `El mensaje no puede superar los ${max} caracteres.`,
    },
    success: "¡Mensaje enviado! Te responderé lo antes posible.",
    errorDefault:
      "Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.",
  },
  en: {
    form: {
      title: "Contact",
      subtitle: "Let's work together!",
      description: "Write to me and I will get back to you as soon as possible.",
      fields: {
        name: {
          label: "Name",
          placeholder: "Full name",
        },
        email: {
          label: "Email",
          placeholder: "you@email.com",
        },
        message: {
          label: "Message",
          placeholder: "Hi, Maria! I'm writing because...",
        },
      },
      submit: "Send",
      submitting: "Sending...",
      sent: "Message sent successfully!",
      sendAnother: "Send another message",
      error: "Error sending",
    },
    info: {
      contactTitle: "Contact information",
      availabilityTitle: "Availability",
      cvTitle: "Resume",
      cvDownload: "Download CV",
      socialTitle: "Social",
      copied: "Copied",
      copyEmail: "Copy email to clipboard",
    },
    validation: {
      required: "All fields are required.",
      invalidEmail: "Please enter a valid email.",
      messageMin: "The message must be at least 10 characters long.",
      messageMax: (max: number) => `The message cannot exceed ${max} characters.`,
    },
    success: "Message sent! I will get back to you as soon as possible.",
    errorDefault: "Error sending the message. Please try again later.",
  },
};

export const FORM_STATUS = ["idle", "loading", "success", "error"] as const;
export type FormStatus = (typeof FORM_STATUS)[number];