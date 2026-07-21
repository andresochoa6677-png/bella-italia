"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Loader2, Users } from "lucide-react";
import { reservationTimeSlots, useReservation } from "@/lib/use-reservation";
import { fadeUp, staggerContainerFast } from "@/lib/motion";
import { unsplash } from "@/lib/unsplash";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

/**
 * Reservation CTA — booking form prepared for future integration.
 *
 * The form validates locally, then calls `useReservation().submitReservation`,
 * which is currently a stub. Swap the hook's body for a real API call when the
 * booking provider is ready; the UI does not need to change.
 */

const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];
const OCCASIONS = ["Casual dining", "Birthday", "Anniversary", "Business", "Other"];

/** Atmospheric dining image used beside the reservation pitch. */
const reserveImage = unsplash("1414235077428-338989a2e8c0", {
  w: 900,
  h: 600,
  q: 72,
  fit: "crop",
  crop: "entropy",
});

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  occasion: string;
  notes: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  partySize: 2,
  occasion: OCCASIONS[0],
  notes: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

const today = new Date().toISOString().split("T")[0];

function validate(values: FormState): Errors {
  const e: Errors = {};
  if (!values.name.trim()) e.name = "Please enter your name.";
  if (!values.email.trim()) {
    e.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    e.email = "Please enter a valid email.";
  }
  if (!values.phone.trim()) {
    e.phone = "Please enter a phone number.";
  } else if (values.phone.replace(/[^\d]/g, "").length < 7) {
    e.phone = "Please enter a valid phone number.";
  }
  if (!values.date) e.date = "Select a date.";
  if (!values.time) e.time = "Select a time.";
  return e;
}

export function ReservationCTA() {
  const { result, submitReservation, reset } = useReservation();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const submitting = result.status === "submitting";
  const success = result.status === "success";

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value =
        field === "partySize" ? Number(e.target.value) : e.target.value;
      setValues((v) => ({ ...v, [field]: value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    await submitReservation(values);
  };

  return (
    <Section id="reserve" background="wine" ariaLabel="Reserve a table">
      <div className="grid items-stretch gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Left: pitch + atmospheric image */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Prenotazioni"
            title="Reserve your"
            titleAccent="table"
            subtitle="Walk-ins are welcome, but for evening service and weekends we recommend booking ahead. Parties of 6 or more, please call us directly."
            onDark
          />
          {/* Atmospheric image strip */}
          <motion.div
            variants={fadeUp}
            className="relative hidden h-48 overflow-hidden rounded-[1.5rem] border border-cream/10 sm:block"
          >
            <SmartImage
              src={reserveImage}
              alt="A candlelit table set for dinner with wine"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-full w-full"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-wine-deep/85 via-wine-deep/30 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5">
              <p className="font-display text-lg italic text-cream">
                &ldquo;A meal is something shared, not rushed.&rdquo;
              </p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/70">
                — Nonna Lucia
              </p>
            </div>
          </motion.div>
          <motion.dl
            variants={fadeUp}
            className="grid grid-cols-2 gap-6 border-t border-cream/15 pt-7 text-sm"
          >
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/60">
                Lunch
              </dt>
              <dd className="mt-1.5 text-cream">Tue–Sun, 12:00–15:00</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/60">
                Dinner
              </dt>
              <dd className="mt-1.5 text-cream">Tue–Thu 17:00–22:30</dd>
              <dd className="text-cream/80">Fri–Sat 17:00–23:30</dd>
            </div>
          </motion.dl>
        </div>

        {/* Right: form card */}
        <motion.div
          variants={fadeUp}
          className="rounded-[1.75rem] bg-ivory p-7 text-foreground shadow-[var(--shadow-float)] sm:p-9"
        >
          {success ? (
            <SuccessState
              confirmationId={result.confirmationId}
              onReset={() => {
                reset();
                setValues(initialState);
              }}
            />
          ) : (
            <motion.form
              variants={staggerContainerFast}
              onSubmit={onSubmit}
              noValidate
              className="grid gap-5"
            >
              <div className="mb-2 flex flex-col items-center gap-3 text-center">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-terracotta">
                  Booking details
                </span>
                <h3 className="font-display text-2xl text-foreground">
                  Plan your evening
                </h3>
                <span className="ornament" aria-hidden="true">
                  <span className="ornament__glyph" />
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" htmlFor="name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={update("name")}
                    aria-invalid={!!errors.name}
                    className={inputClass(!!errors.name)}
                    placeholder="Maria Rossi"
                  />
                </Field>
                <Field label="Email" htmlFor="email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={update("email")}
                    aria-invalid={!!errors.email}
                    className={inputClass(!!errors.email)}
                    placeholder="maria@example.com"
                  />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone" htmlFor="phone" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={update("phone")}
                    aria-invalid={!!errors.phone}
                    className={inputClass(!!errors.phone)}
                    placeholder="+1 (555) 123-4567"
                  />
                </Field>
                <Field label="Party size" htmlFor="partySize">
                  <div className="relative">
                    <Users
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                    <select
                      id="partySize"
                      value={values.partySize}
                      onChange={update("partySize")}
                      className={cn(inputClass(false), "pl-9")}
                    >
                      {PARTY_SIZES.map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Date" htmlFor="date" error={errors.date}>
                  <input
                    id="date"
                    type="date"
                    min={today}
                    value={values.date}
                    onChange={update("date")}
                    aria-invalid={!!errors.date}
                    className={inputClass(!!errors.date)}
                  />
                </Field>
                <Field label="Time" htmlFor="time" error={errors.time}>
                  <select
                    id="time"
                    value={values.time}
                    onChange={update("time")}
                    aria-invalid={!!errors.time}
                    className={inputClass(!!errors.time)}
                  >
                    <option value="">Select a time</option>
                    {reservationTimeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Occasion" htmlFor="occasion">
                <select
                  id="occasion"
                  value={values.occasion}
                  onChange={update("occasion")}
                  className={inputClass(false)}
                >
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Special requests (optional)" htmlFor="notes">
                <textarea
                  id="notes"
                  rows={3}
                  value={values.notes}
                  onChange={update("notes")}
                  className={cn(inputClass(false), "resize-none")}
                  placeholder="Allergies, seating preferences, celebrations…"
                />
              </Field>

              {result.status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {result.error}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                fullWidth
                disabled={submitting}
                leftIcon={
                  submitting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Calendar size={18} />
                  )
                }
              >
                {submitting ? "Securing your table…" : "Request reservation"}
              </Button>

              <p className="text-center text-xs text-taupe">
                You&apos;ll receive a confirmation email once the restaurant
                approves your request.
              </p>
            </motion.form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- helpers ---------- */

function inputClass(hasError: boolean) {
  return cn(
    "h-12 w-full rounded-xl border bg-ivory/60 px-4 text-sm outline-none transition-all duration-200",
    "placeholder:text-taupe/70",
    "focus:border-terracotta focus:bg-ivory focus:ring-2 focus:ring-terracotta/25",
    hasError ? "border-red-400/80 focus:border-red-400 focus:ring-red-400/25" : "border-sand-strong",
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-taupe"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState({
  confirmationId,
  onReset,
}: {
  confirmationId: string | null;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-5 py-10 text-center"
      role="status"
    >
      <span
        className="flex h-16 w-16 items-center justify-center rounded-full bg-olive/10 text-olive"
        aria-hidden="true"
      >
        <CheckCircle2 size={36} />
      </span>
      <span className="ornament" aria-hidden="true">
        <span className="ornament__glyph" />
      </span>
      <h3 className="font-display text-3xl text-foreground">Reservation requested</h3>
      <p className="max-w-sm text-sm leading-relaxed text-muted text-pretty">
        Thank you — we&apos;ve received your request and will confirm by email
        shortly. Your reference is{" "}
        <span className="font-display text-base italic text-terracotta">
          {confirmationId}
        </span>
        .
      </p>
      <Button onClick={onReset} variant="outline" className="mt-2">
        Make another reservation
      </Button>
    </motion.div>
  );
}
