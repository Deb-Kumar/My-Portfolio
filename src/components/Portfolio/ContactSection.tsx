import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SpotlightCard } from '../ui/SpotlightCard';

type PayloadField = 'recipient' | 'sender' | 'email' | 'message';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [focusedField, setFocusedField] = useState<PayloadField | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [formNotice, setFormNotice] = useState<{ text: string; isError: boolean } | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const payloadObject: Record<PayloadField, string> = {
    recipient: PROFILE.email,
    sender: senderName.trim() || '[Awaiting Name]',
    email: senderEmail.trim() || '[Awaiting Email]',
    message: message.trim() || '[Awaiting Message]'
  };

  const livePayload = JSON.stringify(payloadObject, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(livePayload);
      setCopiedJson(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setFormNotice({
        text: `Clipboard unavailable — reach out directly at ${PROFILE.email}.`,
        isError: true
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice({
        text: 'Please complete name, email, and message before dispatching.',
        isError: true
      });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setFormNotice({
        text: 'Please enter a valid email address so I can reply to you.',
        isError: true
      });
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setFormNotice({
      text: 'Opening your default email client with the prepared transmission payload...',
      isError: false
    });
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const payloadEntries = Object.entries(payloadObject) as [PayloadField, string][];

  return (
    <section
      id="contact"
      className="relative border-t border-black/8 bg-white py-20 transition-colors duration-300 md:py-28 dark:border-slate-400/10 dark:bg-transparent"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="mb-3 font-mono text-[0.76rem] font-semibold tracking-[0.14em] text-sky-700 uppercase dark:text-[#00f2fe]">
                // 05 LIVE DISPATCH HUB
              </p>
              <h2 className="mb-4 font-heading text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0A0A0A] dark:text-white">
                Let&apos;s Build Something Exceptional.
              </h2>
              <p className="mb-6 text-[0.96rem] leading-[1.7] text-slate-600 dark:text-[#8892b0]">
                Fill out the transmission form to watch the live JSON payload react in real time, copy it, or launch a pre-filled email dispatch directly to{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-medium text-sky-700 no-underline hover:underline dark:font-normal dark:text-[#00f2fe]"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
            </div>

            <div
              role="region"
              aria-label="Live JSON payload preview"
              className="overflow-hidden rounded-[18px] border border-slate-200 bg-slate-50 shadow-[0_18px_46px_rgba(15,23,42,0.08)] dark:border-sky-400/25 dark:bg-[#0a0e17]/90 dark:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9),0_0_35px_rgba(0,242,254,0.12)]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-3 font-mono text-[0.76rem] font-semibold text-sky-700 dark:border-slate-400/15 dark:bg-[#0f1420]/95 dark:font-normal dark:text-[#00f2fe]">
                <span>// payload_preview.json</span>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[0.7rem] text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-400/25 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#00f2fe] dark:hover:text-[#00f2fe]"
                >
                  {copiedJson ? (
                    <>
                      <Check size={12} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      <span>Copy JSON</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-[1.7] whitespace-pre-wrap break-words text-slate-600 dark:text-slate-400">
                <code>
                  <span className="text-slate-400 dark:text-slate-500">{'{\n'}</span>
                  {payloadEntries.map(([key, value], idx) => {
                    const isHighlighted = focusedField === key;
                    const isPlaceholder = value.startsWith('[Awaiting');
                    const comma = idx < payloadEntries.length - 1 ? ',' : '';
                    return (
                      <span
                        key={key}
                        className={`block rounded px-1.5 transition-colors duration-150 ${
                          isHighlighted ? 'bg-sky-500/10 dark:bg-[#00f2fe]/12' : ''
                        }`}
                      >
                        {'  '}
                        <span className="text-sky-700 dark:text-[#00f2fe]">&quot;{key}&quot;</span>
                        <span className="text-slate-400 dark:text-slate-500">: </span>
                        <span
                          className={
                            isPlaceholder
                              ? 'text-amber-700 dark:text-amber-300/80'
                              : 'text-emerald-700 dark:text-emerald-300'
                          }
                        >
                          {JSON.stringify(value)}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500">{comma}</span>
                      </span>
                    );
                  })}
                  <span className="text-slate-400 dark:text-slate-500">{'}'}</span>
                </code>
              </pre>
            </div>
          </motion.div>

          <SpotlightCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="p-7"
          >
            <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[0.74rem] text-slate-700 dark:text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Jane Doe"
                  value={senderName}
                  onFocus={() => setFocusedField('sender')}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    setFormNotice(null);
                  }}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[0.92rem] text-[#0A0A0A] placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-400/20 dark:bg-[#04060a]/85 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#00f2fe]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[0.74rem] text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="jane@company.com"
                  value={senderEmail}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    setFormNotice(null);
                  }}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[0.92rem] text-[#0A0A0A] placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-400/20 dark:bg-[#04060a]/85 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#00f2fe]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[0.74rem] text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Share project goals, role details, or research ideas..."
                  value={message}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setFormNotice(null);
                  }}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[0.92rem] text-[#0A0A0A] placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-400/20 dark:bg-[#04060a]/85 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#00f2fe]"
                />
              </div>

              {formNotice && (
                <p
                  role="status"
                  className={`flex items-center gap-2 font-mono text-[0.78rem] ${
                    formNotice.isError
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-sky-700 dark:text-[#00f2fe]'
                  }`}
                >
                  <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
                  <span>{formNotice.text}</span>
                </p>
              )}

              <button
                type="submit"
                className="mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3.5 text-[0.94rem] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-[0_10px_28px_rgba(2,132,199,0.22)] dark:bg-gradient-to-br dark:from-white dark:to-[#d8f8ff] dark:text-[#04060a] dark:hover:from-[#00f2fe] dark:hover:to-[#4facfe] dark:hover:shadow-[0_10px_28px_rgba(0,242,254,0.28)]"
              >
                <span>Send Message</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
