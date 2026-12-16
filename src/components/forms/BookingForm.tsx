"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { submitBooking, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  f: Dict["form"];
  treatments: string[];
  variant?: "full" | "quick";
  defaultTreatment?: string;
};

const initial: FormState = { status: "idle" };

export function BookingForm({ locale, f, treatments, variant = "full", defaultTreatment }: Props) {
  const [state, action, pending] = useActionState(submitBooking, initial);
  const [dismissed, setDismissed] = useState<FormState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const full = variant === "full";
  const v = state.values ?? {};
  const err = state.errors ?? {};
  const showSuccess = state.status === "success" && dismissed !== state;

  // Move focus to the first invalid field after a failed submit.
  useEffect(() => {
    if (state.status === "error" && state.errors) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  const id = (name: string) => `${variant}-${name}`;
  const errorText = (key: keyof typeof f.errors) =>
    err[key] ? (
      <p id={id(`${key}-error`)} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
        <AlertCircle className="size-4 shrink-0" aria-hidden /> {f.errors[key]}
      </p>
    ) : null;
  const invalid = (key: keyof typeof f.errors) =>
    err[key] ? { "aria-invalid": true as const, "aria-describedby": id(`${key}-error`) } : {};

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {showSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0 }}
            style={{ transformPerspective: 800 }}
            className="flex flex-col items-center py-10 text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"
            >
              <CheckCircle2 className="size-9" aria-hidden />
            </motion.span>
            <h3 className="mt-5 text-2xl font-bold text-navy-900">{f.successTitle}</h3>
            <p className="mt-2 max-w-sm text-muted">{f.successText}</p>
            <button type="button" onClick={() => setDismissed(state)} className="btn btn-ghost mt-6">
              {f.another}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            action={action}
            initial={false}
            exit={{ opacity: 0 }}
            noValidate
            className="grid gap-4 sm:grid-cols-2"
          >
            <input type="hidden" name="locale" value={locale} />
            <input type="hidden" name="source" value={variant} />
            {/* Honeypot — hidden from people, tempting to bots. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className={full ? "" : "sm:col-span-2"}>
              <label htmlFor={id("name")} className="label">{f.name} <span className="text-red-700">*</span></label>
              <input id={id("name")} name="name" required autoComplete="name" defaultValue={v.name} className="field" {...invalid("name")} />
              {errorText("name")}
            </div>
            <div className={full ? "" : "sm:col-span-2"}>
              <label htmlFor={id("phone")} className="label">{f.phone} <span className="text-red-700">*</span></label>
              <input id={id("phone")} name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="+880 1…" defaultValue={v.phone} className="field" {...invalid("phone")} />
              {errorText("phone")}
            </div>

            {full && (
              <>
                <div>
                  <label htmlFor={id("email")} className="label">{f.email} <span className="font-normal text-muted">({f.optional})</span></label>
                  <input id={id("email")} name="email" type="email" autoComplete="email" defaultValue={v.email} className="field" {...invalid("email")} />
                  {errorText("email")}
                </div>
                <div>
                  <label htmlFor={id("age")} className="label">{f.age} <span className="font-normal text-muted">({f.optional})</span></label>
                  <input id={id("age")} name="age" type="number" inputMode="numeric" min={18} max={60} defaultValue={v.age} className="field" {...invalid("age")} />
                  {errorText("age")}
                </div>
                <Select id={id("applicant")} name="applicant" label={f.applicant} options={f.applicantOptions} placeholder={f.select} defaultValue={v.applicant} />
                <Select id={id("trying")} name="trying" label={f.trying} options={f.tryingOptions} placeholder={f.select} defaultValue={v.trying} />
                <Select
                  id={id("treatment")}
                  name="treatment"
                  label={f.treatment}
                  options={[f.treatmentNotSure, ...treatments]}
                  placeholder={f.select}
                  defaultValue={v.treatment ?? defaultTreatment}
                />
              </>
            )}
            <Select
              id={id("time")}
              name="time"
              label={f.time}
              options={f.timeOptions}
              placeholder={f.select}
              defaultValue={v.time}
              className={full ? "" : "sm:col-span-2"}
            />
            {full && (
              <div className="sm:col-span-2">
                <label htmlFor={id("message")} className="label">{f.message} <span className="font-normal text-muted">({f.optional})</span></label>
                <textarea id={id("message")} name="message" rows={4} maxLength={2000} defaultValue={v.message} className="field py-3" />
              </div>
            )}

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  defaultChecked={v.consent === "on"}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer accent-navy-800"
                  {...invalid("consent")}
                />
                <span>{f.consent}</span>
              </label>
              {errorText("consent")}
            </div>

            {state.status === "error" && state.message && (
              <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">
                <AlertCircle className="size-4 shrink-0" aria-hidden />
                {state.message === "rate" ? f.errorRate : f.errorGeneric}
              </p>
            )}

            <button type="submit" disabled={pending} className="btn btn-primary w-full sm:col-span-2">
              {pending ? (
                <>
                  <Loader2 className="size-5 animate-spin" aria-hidden /> {f.submitting}
                </>
              ) : full ? f.submit : f.submitQuick}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Select({
  id, name, label, options, placeholder, defaultValue, className = "",
}: { id: string; name: string; label: string; options: string[]; placeholder: string; defaultValue?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} name={name} defaultValue={defaultValue ?? ""} className="field cursor-pointer appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%235b6577%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:20px] bg-[right_14px_center] bg-no-repeat pr-11">
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
