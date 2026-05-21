"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useContactForm } from "@/hooks/use-contact-form";
import { useCursorContext } from "@/context/cursor-context";
import { cn } from "@/lib/utils";

/**
 * CLIENT — owns form state, validation, submission via Axios.
 * Feedback via react-hot-toast (wired in layout.tsx).
 */
export default function ContactForm() {
  const {
    data,
    errors,
    isLoading,
    isSubmitted,
    handleChange,
    handleSubmit,
    reset,
  } = useContactForm();
  const { onMouseEnterButton, onMouseLeaveButton } = useCursorContext();

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {/* ── Success state ─────────────────────────── */}
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center py-20 px-8 rounded-3xl border border-brand-primary/20 bg-brand-primary/5 min-h-[480px]"
          >
            <div className="relative w-16 h-16 mb-6">
              <span className="absolute inset-0 rounded-full bg-brand-primary/20 animate-ping" />
              <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-brand-primary text-2xl">
                ✓
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-3">
              Message received.
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-8 max-w-xs">
              We read every message personally. Expect a reply within 24 hours.
            </p>
            <button
              onClick={reset}
              onMouseEnter={onMouseEnterButton}
              onMouseLeave={onMouseLeaveButton}
              className="px-6 py-2.5 rounded-full border border-brand-primary/30 text-brand-primary text-sm font-mono tracking-wide hover:bg-brand-primary/10 transition-colors"
            >
              Send another →
            </button>
          </motion.div>
        ) : (
          /* ── Form ──────────────────────────────────── */
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-5 p-8 rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
            aria-label="Contact form"
          >
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1">
              Send a message
            </p>

            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="name"
                label="Full Name"
                type="text"
                value={data.name}
                error={errors.name}
                placeholder="Jane Smith"
                onChange={(v) => handleChange("name", v)}
                required
              />
              <Field
                id="email"
                label="Email Address"
                type="email"
                value={data.email}
                error={errors.email}
                placeholder="jane@studio.com"
                onChange={(v) => handleChange("email", v)}
                required
              />
            </div>

            {/* Subject */}
            <Field
              id="subject"
              label="Subject"
              type="text"
              value={data.subject}
              error={errors.subject}
              placeholder="Press enquiry / Partnership / Other"
              onChange={(v) => handleChange("subject", v)}
              required
            />

            {/* Message */}
            <FieldTextarea
              id="message"
              label="Message"
              value={data.message}
              error={errors.message}
              placeholder="Tell us what's on your mind…"
              onChange={(v) => handleChange("message", v)}
              required
            />

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              onMouseEnter={onMouseEnterButton}
              onMouseLeave={onMouseLeaveButton}
              className={cn(
                "relative mt-2 w-full py-4 rounded-2xl font-semibold text-sm tracking-wide",
                "bg-brand-primary text-brand-void",
                "hover:bg-brand-primary/90 transition-colors duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
                "disabled:opacity-60 disabled:cursor-not-allowed",
              )}
              whileTap={isLoading ? {} : { scale: 0.98 }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <LoadingDots />
                  Sending…
                </span>
              ) : (
                "Send Message →"
              )}
            </motion.button>

            <p className="text-[10px] text-center text-[var(--text-muted)] font-mono tracking-wide">
              We respect your privacy. No spam, ever.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Text input field ──────────────────────────────────────────────────────── */

interface FieldProps {
  id: string;
  label: string;
  type: string;
  value: string;
  error?: string;
  placeholder: string;
  onChange: (v: string) => void;
  required?: boolean;
}

function Field({
  id,
  label,
  type,
  value,
  error,
  placeholder,
  onChange,
  required,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]"
      >
        {label}
        {required && (
          <span className="text-brand-primary ml-0.5" aria-hidden>
            *
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        required={required}
        className={cn(
          "w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg)] border text-[var(--text-primary)]",
          "placeholder-[var(--text-muted)] transition-colors duration-200",
          "focus:outline-none focus:border-brand-primary",
          error ? "border-brand-secondary" : "border-[var(--border)]",
        )}
      />
      {error && (
        <p
          id={`${id}-err`}
          className="text-xs text-brand-secondary font-mono"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Textarea field ────────────────────────────────────────────────────────── */

function FieldTextarea({
  id,
  label,
  value,
  error,
  placeholder,
  onChange,
  required,
}: Omit<FieldProps, "type">) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]"
      >
        {label}
        {required && (
          <span className="text-brand-primary ml-0.5" aria-hidden>
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        required={required}
        className={cn(
          "w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg)] border text-[var(--text-primary)]",
          "placeholder-[var(--text-muted)] transition-colors duration-200 resize-none",
          "focus:outline-none focus:border-brand-primary",
          error ? "border-brand-secondary" : "border-[var(--border)]",
        )}
      />
      {error && (
        <p
          id={`${id}-err`}
          className="text-xs text-brand-secondary font-mono"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Loading indicator ─────────────────────────────────────────────────────── */

function LoadingDots() {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-brand-void"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
    </span>
  );
}
