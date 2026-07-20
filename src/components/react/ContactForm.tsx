import { useState, useRef, useEffect } from "react";
import type { FormStatus } from "@data/contact";
import ContactInfo from "./contact/ContactInfo.tsx";
import { SendIcon, CheckIcon, ErrorIcon } from "./icons/StatusIcons.tsx";
import { useLanguage } from "@lib/LanguageContext";
import "./ContactForm.css";

const MESSAGE_MAX = 1000;
const MESSAGE_MIN = 10;

function validate({
  name,
  email,
  message,
  validation,
}: {
  name: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  message: FormDataEntryValue | null;
  validation: {
    required: string;
    invalidEmail: string;
    messageMin: string;
    messageMax: string;
  };
}): string | null {
  if (
    !name?.toString().trim() ||
    !email?.toString().trim() ||
    !message?.toString().trim()
  ) {
    return validation.required;
  }
  const emailStr = email.toString().trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailStr)) {
    return validation.invalidEmail;
  }
  const msgStr = message.toString().trim();
  if (msgStr.length < MESSAGE_MIN) {
    return validation.messageMin;
  }
  if (message.toString().length > MESSAGE_MAX) {
    return validation.messageMax;
  }
  return null;
}

export default function ContactForm() {
  const { language } = useLanguage();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [touchedFields, setTouchedFields] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [isRevealed, setIsRevealed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const t = {
    contact: language === "es" ? {
      title: "Contacto",
      subtitle: "¡Trabajemos juntos!",
      description: "Escríbeme y me pondré en contacto contigo lo antes posible.",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando...",
      sent: "¡Mensaje enviado con éxito!",
      sendAnother: "Enviar otro mensaje",
      error: "Error al enviar",
      required: "Todos los campos son obligatorios.",
      invalidEmail: "Ingresa un correo válido.",
      messageMin: "El mensaje debe tener como mínimo 10 carácteres.",
      messageMax: `El mensaje no puede superar los ${MESSAGE_MAX} caracteres.`,
      namePlaceholder: "Nombre completo",
      emailPlaceholder: "tu@correo.com",
      messagePlaceholder: "¡Hola, Maria! Te escribo porque...",
      defaultError: "Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.",
    } : {
      title: "Contact",
      subtitle: "Let's work together!",
      description: "Write to me and I'll get back to you as soon as possible.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      sending: "Sending...",
      sent: "Message sent successfully!",
      sendAnother: "Send another message",
      error: "Error sending",
      required: "All fields are required.",
      invalidEmail: "Please enter a valid email.",
      messageMin: "Message must be at least 10 characters.",
      messageMax: `Message cannot exceed ${MESSAGE_MAX} characters.`,
      namePlaceholder: "Full name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Hi, Maria! I'm writing because...",
      defaultError: "Error sending message. Please try again later.",
    }
  };

  const formTitle = language === 'es' ? "Contacto" : "Contact";

  const validationText = {
    required: t.contact.required,
    invalidEmail: t.contact.invalidEmail,
    messageMin: t.contact.messageMin,
    messageMax: t.contact.messageMax,
  };

  function validateField(field: string, value: string): string | null {
    if (!value.trim()) {
      return validationText.required;
    }
    if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) {
        return validationText.invalidEmail;
      }
    }
    if (field === 'message') {
      if (value.trim().length < MESSAGE_MIN) {
        return validationText.messageMin;
      }
      if (value.length > MESSAGE_MAX) {
        return validationText.messageMax;
      }
    }
    return null;
  }

  function handleFieldBlur(field: string, value: string) {
    setTouchedFields(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, value);
    setFieldErrors(prev => ({ ...prev, [field]: error || undefined }));
  }

  function handleFieldChange(field: string, value: string) {
    if (touchedFields[field as keyof typeof touchedFields]) {
      const error = validateField(field, value);
      setFieldErrors(prev => ({ ...prev, [field]: error || undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const fields = {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    };

    const validationError = validate({ ...fields, validation: validationText });
    if (validationError) {
      setErrorMsg(validationError);
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || t.contact.defaultError);
      }
      setStatus("success");
      form.reset();
      setCharCount(0);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : t.contact.defaultError,
      );
      setStatus("error");
    }
  }

  function handleRetry() {
    setStatus("idle");
    setErrorMsg("");
    setCharCount(0);
  }

  const isDisabled = status === "loading";

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionQuery.matches) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contacto" data-react-component className="section-wrapper contact-section">
      <div className={`section-heading${isRevealed ? ' revealed' : ''}`}>
        <h2 className="title-block">
          <span className="bracket bracket--open" aria-hidden="true">{'\u003C'}</span>
          <span className="title-main">{formTitle}</span>
          <span className="bracket bracket--close" aria-hidden="true">{'/\u003E'}</span>
        </h2>
      </div>

      <div className={`contact-grid stagger-children${isRevealed ? ' revealed' : ''}`}>
        {/* ── Left: Form ── */}
        <div className="contact-card stagger-1">
          <div className="contact-card-header">
            <h3 className="contact-card-title">{t.contact.subtitle}</h3>
            <p className="contact-card-desc">{t.contact.description}</p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="contact-form"
            noValidate
          >
            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                {t.contact.name}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder={t.contact.namePlaceholder}
                className={`form-input${fieldErrors.name ? " form-input--error" : ""}`}
                required
                disabled={isDisabled}
                autoComplete="name"
                onBlur={(e) => handleFieldBlur('name', e.target.value)}
                onChange={(e) => handleFieldChange('name', e.target.value)}
              />
              {fieldErrors.name && touchedFields.name && (
                <span className="form-field-error">{fieldErrors.name}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                {t.contact.email}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder={t.contact.emailPlaceholder}
                className={`form-input${fieldErrors.email ? " form-input--error" : ""}`}
                required
                disabled={isDisabled}
                autoComplete="email"
                onBlur={(e) => handleFieldBlur('email', e.target.value)}
                onChange={(e) => handleFieldChange('email', e.target.value)}
              />
              {fieldErrors.email && touchedFields.email && (
                <span className="form-field-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                {t.contact.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={MESSAGE_MAX}
                placeholder={t.contact.messagePlaceholder}
                className={`form-textarea${fieldErrors.message ? " form-textarea--error" : ""}`}
                required
                disabled={isDisabled}
                onChange={(e) => {
                  setCharCount(e.target.value.length);
                  handleFieldChange('message', e.target.value);
                }}
                onBlur={(e) => handleFieldBlur('message', e.target.value)}
              />
              <span
                className={`form-counter${charCount >= MESSAGE_MAX ? " form-counter--full" : ""}${charCount > MESSAGE_MAX * 0.8 ? " form-counter--warning" : ""}`}
                aria-live="polite"
              >
                {charCount}/{MESSAGE_MAX}
              </span>
              {fieldErrors.message && touchedFields.message && (
                <span className="form-field-error">{fieldErrors.message}</span>
              )}
            </div>

            {status === "error" && (
              <div className="form-alert form-alert--error">
                <ErrorIcon size={16} className="form-alert-icon" />
                <span>{errorMsg}</span>
              </div>
            )}

            {status === "success" ? (
              <div className="form-success">
                <CheckIcon size={48} className="form-success-icon" />
                <span>{t.contact.sent}</span>
                <button
                  type="button"
                  className="form-send-another"
                  onClick={handleRetry}
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <button
                type="submit"
                className="form-submit"
                disabled={isDisabled}
              >
                {isDisabled ? (
                  <>
                    <span className="form-spinner" aria-hidden="true" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    <SendIcon size={16} className="form-submit-icon" />
                    {t.contact.send}
                  </>
                )}
              </button>
            )}
          </form>
        </div>

        {/* ── Right: Info ── */}
        <ContactInfo className="stagger-2" />
      </div>
    </section>
  );
}
