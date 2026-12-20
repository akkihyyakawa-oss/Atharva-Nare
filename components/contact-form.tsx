'use client';

import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import {
  buildMailtoHref,
  hasContactErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/lib/validation';
import { cn } from '@/lib/utils';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (hasContactErrors(nextErrors)) {
      return;
    }

    setSubmittedValues({ ...values });
    setValues(INITIAL_VALUES);
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submittedValues) {
    const mailtoHref = buildMailtoHref(PROFILE.email, submittedValues);
    return (
      <div
        role="status"
        className="glass-surface p-7 sm:p-10 space-y-5"
      >
        <div className="flex items-center gap-3 text-[#E6CCA0]">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-xs font-medium tracking-[0.1em]">
            Message Ready to Send
          </p>
        </div>
        <h3 className="font-serif text-3xl text-[#F5F3EE]">
          Thank you, {submittedValues.name.trim()}.
        </h3>
        <p className="text-sm leading-relaxed text-[#A19E97]">
          Your note has been validated and prepared. Because this portfolio runs
          without a server mail queue, click below to open your email client
          addressed directly to{' '}
          <span className="text-[#F5F3EE]">{PROFILE.email}</span> with your
          message pre-filled.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={mailtoHref}
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#E6CCA0] px-6 py-2.5 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => setSubmittedValues(null)}
            className="inline-flex min-h-[46px] items-center border border-white/[0.16] px-5 py-2.5 text-sm text-[#A19E97] hover:text-[#F5F3EE] transition-colors"
          >
            Write Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-surface p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-xs tracking-[0.06em] text-[#A19E97]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => handleChange('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className={cn(
              'w-full min-h-[46px] border bg-[#060607]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#706D67] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
              errors.name ? 'border-[#E58E7A]' : 'border-white/[0.14]'
            )}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs text-[#F2A694]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-xs tracking-[0.06em] text-[#A19E97]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => handleChange('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className={cn(
              'w-full min-h-[46px] border bg-[#060607]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#706D67] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
              errors.email ? 'border-[#E58E7A]' : 'border-white/[0.14]'
            )}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs text-[#F2A694]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-xs tracking-[0.06em] text-[#A19E97]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={(event) => handleChange('subject', event.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          placeholder="Project idea, collaboration, or opportunity"
          className={cn(
            'w-full min-h-[46px] border bg-[#060607]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#706D67] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
            errors.subject ? 'border-[#E58E7A]' : 'border-white/[0.14]'
          )}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs text-[#F2A694]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.subject}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-xs tracking-[0.06em] text-[#A19E97]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => handleChange('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell me a little about what you'd like to create together..."
          className={cn(
            'w-full border bg-[#060607]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#706D67] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A] resize-y',
            errors.message ? 'border-[#E58E7A]' : 'border-white/[0.14]'
          )}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs text-[#F2A694]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 bg-[#E6CCA0] px-8 py-3 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Prepare Message
      </button>
    </form>
  );
}
