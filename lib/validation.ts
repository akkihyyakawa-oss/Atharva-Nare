import type {
  CertificateCategory,
  CertificateItem,
  ProjectCategory,
  ProjectItem,
} from './portfolio-data';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterCertificates(
  certificates: CertificateItem[],
  category: CertificateCategory
): CertificateItem[] {
  if (category === 'All') {
    return certificates;
  }
  return certificates.filter((certificate) => certificate.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a brief subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues
): string {
  const subject = values.subject.trim() || 'Portfolio Enquiry';
  const bodyLines = [
    `Hi Atharva,`,
    '',
    values.message.trim(),
    '',
    '—',
    `Name: ${values.name.trim()}`,
    `Reply Email: ${values.email.trim()}`,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  // URLSearchParams encodes spaces as '+' which some mail clients display literally.
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${recipient}?${query}`;
}
