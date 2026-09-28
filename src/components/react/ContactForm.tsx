import { useState, useRef, useEffect } from "react";
import type { FormStatus } from "@data/contact";
import { CONTACT_TEXT, MESSAGE_MAX, MESSAGE_MIN } from "@data/contact";
import type { Lang } from "@/i18n/lang";
import ContactInfo from "./contact/ContactInfo.tsx";
import { SendIcon, CheckIcon, ErrorIcon } from "./icons/StatusIcons.tsx";
import "./ContactForm.css";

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
  if (!name?.toString().trim() || !email?.toString().trim() || !message?.toString().trim()) {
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

export default function ContactForm({ lang }: { lang: Lang }) {
  const text = CONTACT_TEXT[lang];
  const formText = text.form;
  const validation = text.validation;

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [touchedFields, setTouchedFields] = useState<{
    name?: boolean;
    email?: boolean;
    message?: boolean;
  }>({});
  const [isRevealed, setIsRevealed] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return false;
  });
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const t = {
    contact: {
      title: formText.title,
      subtitle: formText.subtitle,
      description: formText.description,
      name: formText.fields.name.label,
      email: formText.fields.email.label,
      message: formText.fields.message.label,
      send: formText.submit,
      sending: formText.submitting,
      sent: formText.sent,
      sendAnother: formText.sendAnother,
      error: formText.error,
      required: validation.required,
      invalidEmail: validation.invalidEmail,
      messageMin: validation.messageMin,
      messageMax: validation.messageMax(MESSAGE_MAX),
      namePlaceholder: formText.fields.name.placeholder,
      emailPlaceholder: formText.fields.email.placeholder,
      messagePlaceholder: formText.fields.message.placeholder,
      defaultError: text.errorDefault,
    },
  };

  const formTitle = formText.title;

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
    if (field === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) {
        return validationText.invalidEmail;
      }
    }
    if (field === "message") {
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
    setTouchedFields((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: error || undefined }));
  }

  function handleFieldChange(field: string, value: string) {
    if (touchedFields[field as keyof typeof touchedFields]) {
      const error = validateField(field, value);
      setFieldErrors((prev) => ({ ...prev, [field]: error || undefined }));
    }
  }

  function handleNoop() {
    // Intentionally empty: honeypot field, visually hidden from humans.
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    data.append("lang", lang);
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
      setErrorMsg(err instanceof Error ? err.message : t.contact.defaultError);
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
    if (isRevealed) return;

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
  }, [isRevealed]);

  return (
    <section
      ref={sectionRef}
      id="contacto"
      data-react-component
      className="section-wrapper contact-section"
    >
      <div className={`section-heading${isRevealed ? " revealed" : ""}`}>
        <h2 className="title-block">
          <span className="bracket bracket--open" aria-hidden="true">
            {"\u003C"}
          </span>
          <span className="title-main">{formTitle}</span>
          <span className="bracket bracket--close" aria-hidden="true">
            {"/\u003E"}
          </span>
        </h2>
      </div>

      <div className={`contact-grid stagger-children${isRevealed ? " revealed" : ""}`}>
        <div className="contact-card stagger-1">
          <div className="contact-card-header">
            <h3 className="contact-card-title">{t.contact.subtitle}</h3>
            <p className="contact-card-desc">{t.contact.description}</p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                onChange={handleNoop}
              />
            </div>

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
                aria-invalid={fieldErrors.name ? true : undefined}
                aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                onBlur={(e) => handleFieldBlur("name", e.target.value)}
                onChange={(e) => handleFieldChange("name", e.target.value)}
              />
              {fieldErrors.name && touchedFields.name && (
                <span id="contact-name-error" className="form-field-error" role="alert">
                  {fieldErrors.name}
                </span>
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
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                onBlur={(e) => handleFieldBlur("email", e.target.value)}
                onChange={(e) => handleFieldChange("email", e.target.value)}
              />
              {fieldErrors.email && touchedFields.email && (
                <span id="contact-email-error" className="form-field-error" role="alert">
                  {fieldErrors.email}
                </span>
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
                aria-invalid={fieldErrors.message ? true : undefined}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                onChange={(e) => {
                  setCharCount(e.target.value.length);
                  handleFieldChange("message", e.target.value);
                }}
                onBlur={(e) => handleFieldBlur("message", e.target.value)}
              />
              <span
                className={`form-counter${charCount >= MESSAGE_MAX ? " form-counter--full" : ""}${charCount > MESSAGE_MAX * 0.8 ? " form-counter--warning" : ""}`}
                aria-live="polite"
              >
                {charCount}/{MESSAGE_MAX}
              </span>
              {fieldErrors.message && touchedFields.message && (
                <span id="contact-message-error" className="form-field-error" role="alert">
                  {fieldErrors.message}
                </span>
              )}
            </div>

            {status === "error" && (
              <div className="form-alert form-alert--error" role="alert">
                <ErrorIcon size={16} className="form-alert-icon" />
                <span>{errorMsg}</span>
              </div>
            )}

            {status === "success" ? (
              <div className="form-success" role="status">
                <CheckIcon size={48} className="form-success-icon" />
                <span>{t.contact.sent}</span>
                <button type="button" className="form-send-another" onClick={handleRetry}>
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <button type="submit" className="form-submit" disabled={isDisabled}>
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

        <ContactInfo lang={lang} className="stagger-2" />
      </div>
    </section>
  );
}
