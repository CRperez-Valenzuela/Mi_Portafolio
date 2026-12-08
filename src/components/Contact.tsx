import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Check,
  CheckCircle,
  Copy,
  Mail,
  Phone,
  Send,
  XCircle,
} from 'lucide-react';
import { CONTACT } from '../data/profile';
import type { ContactFormStatus, CopyField } from '../types';

const COPIED_FEEDBACK_MS = 2000;

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const INPUT_CLASS =
  'w-full rounded-lg border border-white/15 bg-navy-light/80 px-4 py-2.5 text-white placeholder:text-slate transition-colors duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500';

interface ContactRowProps {
  field: CopyField;
  label: string;
  value: string;
  href: string;
  icon: typeof Mail;
  copyLabel: string;
  copiedLabel: string;
  isCopied: boolean;
  onCopy: (field: CopyField, value: string) => void;
}

const ContactRow = ({
  field,
  label,
  value,
  href,
  icon: Icon,
  copyLabel,
  copiedLabel,
  isCopied,
  onCopy,
}: ContactRowProps) => (
  <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
    <a
      href={href}
      className="flex cursor-pointer items-center gap-3 text-white transition-colors duration-200 hover:text-blue-300"
    >
      <Icon className="h-5 w-5 flex-shrink-0 text-blue-400" aria-hidden="true" />
      <span className="flex flex-col text-left">
        <span className="text-xs uppercase tracking-wider text-slate">
          {label}
        </span>
        <span className="text-sm md:text-base">{value}</span>
      </span>
    </a>
    <button
      type="button"
      onClick={() => onCopy(field, value)}
      className="btn btn-primary w-full sm:w-auto"
    >
      {isCopied ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          {copiedLabel}
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          {copyLabel}
        </>
      )}
    </button>
  </div>
);

const Contact = () => {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);

  useEffect(() => {
    return () => window.clearTimeout(copyTimerRef.current);
  }, []);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      if (import.meta.env.DEV) {
        console.error('EmailJS: faltan variables VITE_EMAILJS_* en .env');
      }
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      form.reset();
    } catch (error: unknown) {
      if (import.meta.env.DEV) {
        console.error('EmailJS: no se pudo enviar el mensaje', error);
      }
      setStatus('error');
    }
  };

  const copyValue = async (field: CopyField, value: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(
        () => setCopiedField(null),
        COPIED_FEEDBACK_MS
      );
    } catch (error: unknown) {
      if (import.meta.env.DEV) {
        console.error('Clipboard: no se pudo copiar', error);
      }
    }
  };

  return (
    <section id="contact" className="px-4 pb-32 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          {t('contact.title')}
        </motion.h2>
        <p className="section-subtitle">{t('contact.intro')}</p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-surface mb-8 space-y-4 p-5"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-light">
            {t('contact.directContact')}
          </h3>
          <ContactRow
            field="email"
            label={t('contact.email')}
            value={CONTACT.email}
            href={`mailto:${CONTACT.email}`}
            icon={Mail}
            copyLabel={t('contact.copyEmail')}
            copiedLabel={t('contact.copied')}
            isCopied={copiedField === 'email'}
            onCopy={(field, value) => void copyValue(field, value)}
          />
          <div className="border-t border-white/10" />
          <ContactRow
            field="phone"
            label={t('contact.phone')}
            value={CONTACT.phoneDisplay}
            href={CONTACT.phoneHref}
            icon={Phone}
            copyLabel={t('contact.copyPhone')}
            copiedLabel={t('contact.copied')}
            isCopied={copiedField === 'phone'}
            onCopy={(field, value) => void copyValue(field, value)}
          />
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={(event) => void handleSubmit(event)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card-surface space-y-5 p-5 sm:p-6"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="from_name"
                className="mb-2 block text-sm font-medium text-white"
              >
                {t('contact.name')}
              </label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                autoComplete="name"
                maxLength={120}
                required
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label
                htmlFor="from_email"
                className="mb-2 block text-sm font-medium text-white"
              >
                {t('contact.email')}
              </label>
              <input
                type="email"
                id="from_email"
                name="from_email"
                autoComplete="email"
                maxLength={160}
                required
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-white"
            >
              {t('contact.subject')}
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              maxLength={160}
              required
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-white"
            >
              {t('contact.message')}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={4000}
              required
              className={INPUT_CLASS}
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-primary w-full py-3 text-base disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </span>
            {status === 'success' ? (
              <CheckCircle className="h-5 w-5 text-green-300" aria-hidden="true" />
            ) : status === 'error' ? (
              <XCircle className="h-5 w-5 text-red-300" aria-hidden="true" />
            ) : (
              <Send
                className={`h-5 w-5 ${status === 'sending' ? 'animate-pulse' : ''}`}
                aria-hidden="true"
              />
            )}
          </button>
          <div role="status" aria-live="polite">
            {status === 'success' && (
              <p className="text-center text-green-300">{t('contact.success')}</p>
            )}
            {status === 'error' && (
              <p className="text-center text-red-300">{t('contact.error')}</p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
