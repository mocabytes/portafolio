import { useState, useCallback } from "react";
import { PERSONAL } from "@data/personal";
import { CONTACT_TEXT } from "@data/contact";
import type { Lang } from "@/i18n/lang";
import {
  MailIcon,
  MapPinIcon,
  GitHubIcon,
  LinkedInIcon,
  DownloadIcon,
  CopyIcon,
  CheckmarkIcon,
} from "../icons/StatusIcons.tsx";

export default function ContactInfo({ lang, className }: { lang: Lang; className?: string }) {
  const [copied, setCopied] = useState(false);
  const personal = PERSONAL[lang];
  const { info } = CONTACT_TEXT[lang];

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silently
    }
  }, [personal.email]);

  const t = {
    contactTitle: info.contactTitle,
    availabilityTitle: info.availabilityTitle,
    cvTitle: info.cvTitle,
    cvDownload: info.cvDownload,
    socialTitle: info.socialTitle,
    copied: info.copied,
    copyEmail: info.copyEmail,
  };

  return (
    <div className={`contact-info ${className ?? ""}`}>
      <div className="info-card">
        <h4 className="info-card-title">{t.contactTitle}</h4>
        <ul className="info-list">
          <li className="info-item">
            <MailIcon />
            <span className="email-row">
              <span>{personal.email}</span>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? t.copied : t.copyEmail}
              >
                {copied ? <CheckmarkIcon /> : <CopyIcon />}
              </button>
            </span>
          </li>
          <li className="info-item">
            <MapPinIcon />
            <span>{personal.location}</span>
          </li>
        </ul>
      </div>

      <div className="info-card">
        <h4 className="info-card-title">{t.availabilityTitle}</h4>
        <p className="info-availability">
          <span className="availability-dot" aria-hidden="true" />
          {personal.availability}
        </p>
      </div>

      <div className="info-card">
        <h4 className="info-card-title">{t.cvTitle}</h4>
        <a href={personal.cvPath} className="cv-download-link" download>
          <DownloadIcon />
          {t.cvDownload}
        </a>
      </div>

      <div className="info-card">
        <h4 className="info-card-title">{t.socialTitle}</h4>
        <div className="info-social">
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
