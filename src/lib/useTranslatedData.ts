import { useLanguage } from "./LanguageContext";
import { dataTranslations, type DataLanguage } from "./dataTranslations";
import { PERSONAL, STATS } from "@data/personal";
import { STRENGTHS, STRENGTH_COLUMNS } from "@data/strengths";
import { EXPERIENCE } from "@data/experience";
import { CERTIFICATIONS } from "@data/certifications";
import { PROJECTS } from "@data/projects";
import { EDUCATION } from "@data/education";
import { TECH_DATA } from "@data/techData";
import { CONTACT_TEXT, MESSAGE_MAX, MESSAGE_MIN } from "@data/contact";

export function useTranslatedData() {
  const { language } = useLanguage();
  const lang = language as DataLanguage;
  const t = dataTranslations[lang] as any;

  // Personal data with translations
  const translatedPersonal = {
    ...PERSONAL,
    availability: t.personal.availability,
    tagline: t.personal.tagline,
    bio: t.personal.bio,
    jobTitle: t.personal.jobTitle,
  };

  // Stats with translated labels
  const translatedStats = STATS.map((stat, index) => ({
    ...stat,
    label: Object.values(t.stats)[index] || stat.label,
  }));

  // Strengths with translations
  const translatedStrengthColumns = STRENGTH_COLUMNS.map((col, index) => ({
    ...col,
    heading: Object.values(t.strengths.columns)[index] || col.heading,
  }));

  const translatedStrengths = STRENGTHS.map((strength, index) => ({
    ...strength,
    title: t.strengths.cards[index]?.title || strength.title,
    description: t.strengths.cards[index]?.description || strength.description,
  }));

  // Experience with translations
  const translatedExperience = EXPERIENCE.map((exp, index) => {
    const tExp = t.experience[index];
    if (!tExp) return exp;

    return {
      ...exp,
      position: tExp.position || exp.position,
      description: tExp.description || exp.description,
      achievements: tExp.achievements || exp.achievements,
      company: exp.company === "Proyecto Académico" ? t.academicProject :
                exp.company === "Freelance" ? "Freelance" : exp.company,
      period: exp.period.replace("Presente", t.present),
    };
  });

  // Certifications with translations
  const translatedCertifications = CERTIFICATIONS.map((cert, index) => {
    const tCert = t.certifications[index];
    if (!tCert) return cert;

    return {
      ...cert,
      name: tCert.name || cert.name,
      description: tCert.description || cert.description,
      date: cert.date.replace("Presente", t.present),
    };
  });

  // Projects with translations
  const translatedProjects = PROJECTS.map((project, index) => {
    const tProject = t.projects[index];
    if (!tProject) return project;

    return {
      ...project,
      title: tProject.title || project.title,
      description: tProject.description || project.description,
      longDescription: tProject.longDescription || project.longDescription,
    };
  });

  // Education with translations
  const translatedEducation = {
    ...EDUCATION,
    degree: t.education.degree,
    institution: t.education.institution,
    address: t.education.address,
    yearRange: EDUCATION.yearRange.replace("Presente", t.present),
    status: t.education.status,
    progress: {
      ...EDUCATION.progress,
      label: t.education.progressLabel,
    },
  };

  // Tech data with translated categories
  const techCategoryMap: Record<string, string> = t.techCategories;

  // Contact with translations
  const translatedContact = {
    ...CONTACT_TEXT,
    form: {
      ...CONTACT_TEXT.form,
      title: t.contact.form.title,
      description: t.contact.form.description,
      fields: {
        name: {
          label: t.contact.form.fields.name.label,
          placeholder: t.contact.form.fields.name.placeholder,
        },
        email: {
          label: t.contact.form.fields.email.label,
          placeholder: t.contact.form.fields.email.placeholder,
        },
        message: {
          label: t.contact.form.fields.message.label,
          placeholder: t.contact.form.fields.message.placeholder,
        },
      },
      submit: t.contact.form.submit,
      submitting: t.contact.form.submitting,
      sendAnother: t.contact.form.sendAnother,
    },
    info: {
      ...CONTACT_TEXT.info,
      contactTitle: t.contact.info.contactTitle,
      availabilityTitle: t.contact.info.availabilityTitle,
      cvTitle: t.contact.info.cvTitle,
      cvDownload: t.contact.info.cvDownload,
      socialTitle: t.contact.info.socialTitle,
    },
    validation: {
      required: t.contact.validation.required,
      invalidEmail: t.contact.validation.invalidEmail,
      messageMin: t.contact.validation.messageMin,
      messageMax: t.contact.validation.messageMax,
    },
    success: t.contact.success,
    errorDefault: t.contact.error,
  };

  return {
    personal: translatedPersonal,
    stats: translatedStats,
    strengths: translatedStrengths,
    strengthColumns: translatedStrengthColumns,
    experience: translatedExperience,
    certifications: translatedCertifications,
    projects: translatedProjects,
    education: translatedEducation,
    techData: TECH_DATA,
    techCategoryMap,
    contact: translatedContact,
    messageMax: MESSAGE_MAX,
    messageMin: MESSAGE_MIN,
    searchPlaceholder: t.searchPlaceholder,
    statusLabels: t.statusLabels,
    present: t.present,
  };
}
