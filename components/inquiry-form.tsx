"use client";
import Link from "@/components/site-link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { interests } from "@/lib/content";
import { inquirySchema } from "@/lib/inquiry-validation";
export function InquiryForm({
  defaultInterest = "",
  compact = false,
  houses=["House 1","House 2","House 3","House 4","House 5"],
}: {
  defaultInterest?: string;
  compact?: boolean;
  houses?: string[];
}) {
  const [interest, setInterest] = useState(defaultInterest);
  const [accommodation, setAccommodation] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [notice, setNotice] = useState("");
  const [connected, setConnected] = useState<boolean | null>(null);
  const started = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    started.current = Date.now();
    const timer = setTimeout(() => {
      const p = new URLSearchParams(window.location.search);
      if (interests.includes(p.get("interest") || ""))
        setInterest(p.get("interest")!);
      const house = p.get("accommodation");
      if (house) setAccommodation(house);
    }, 0);
    fetch("/api/inquiries")
      .then((r) => r.json() as Promise<{ connected: boolean }>)
      .then((d) => setConnected(d.connected))
      .catch(() => setConnected(false));
    return () => clearTimeout(timer);
  }, []);
  const event = [
    "Wedding",
    "Private Event",
    "Music or Dance Gathering",
  ].includes(interest);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const result = inquirySchema.safeParse({
      ...values,
      consent: values.consent === "on",
      startedAt: started.current,
    });
    if (!result.success) {
      const next: Record<string, string> = {};
      result.error.issues.forEach((x) => {
        next[String(x.path[0])] = x.message;
      });
      setErrors(next);
      setStatus("idle");
      setTimeout(
        () =>
          formRef.current
            ?.querySelector<HTMLElement>('[aria-invalid="true"]')
            ?.focus(),
        0,
      );
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = (await r.json()) as { error?: string; message: string };
      if (!r.ok)
        throw new Error(
          body.error || "Your inquiry could not be sent. Please try again.",
        );
      setStatus("success");
      setNotice(body.message);
    } catch (err) {
      setStatus("error");
      setNotice(
        err instanceof Error
          ? err.message
          : "Your inquiry was not sent. Please try again.",
      );
    }
  }
  function field(label: string, name: string, type = "text", required = false) {
    return (
      <label>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        <input
          name={name}
          type={type}
          required={required}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          autoComplete={
            name === "name"
              ? "name"
              : name === "email"
                ? "email"
                : name === "phone"
                  ? "tel"
                  : undefined
          }
          min={type === "number" ? "1" : undefined}
        />
        {errors[name] && (
          <span className="field-error" id={`${name}-error`}>
            {errors[name]}
          </span>
        )}
      </label>
    );
  }
  if (status === "success")
    return (
      <div className="form-success" role="status">
        <Check size={38} />
        <h3>Thank you for reaching out.</h3>
        <p>{notice}</p>
        <button
          className="button"
          onClick={() => {
            setStatus("idle");
            started.current = Date.now();
          }}
        >
          Send another inquiry <ArrowUpRight size={16} />
        </button>
      </div>
    );
  return (
    <form
      className={`inquiry-form ${compact ? "compact" : ""}`}
      ref={formRef}
      onSubmit={submit}
      noValidate
    >
      <div className="form-heading">
        <span className="eyebrow">TELL US WHAT YOU HAVE IN MIND</span>
        <p>A few details to begin a conversation.</p>
      </div>
      {connected === false && (
        <div className="connection-notice" role="status">
          Online inquiries are not available yet. This form cannot send or save your message. Please return once inquiries open.
        </div>
      )}
      <div className="form-grid">
        {field("Full name", "name", "text", true)}
        {field("Email address", "email", "email", true)}
        {field("Phone number", "phone", "tel")}
        <label>
          What are you interested in? *
          <select
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
            aria-invalid={!!errors.interest}
          >
            <option value="">Select your experience</option>
            {interests.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          {errors.interest && (
            <span className="field-error">{errors.interest}</span>
          )}
        </label>
        {field("Preferred arrival", "arrival", "date")}
        {field("Preferred departure", "departure", "date")}
        {field("Estimated guests", "guests", "number")}
        <label>
          Which accommodation?
          <select
            name="accommodation"
            value={accommodation}
            onChange={(e) => setAccommodation(e.target.value)}
          >
            <option value="">Select accommodation</option>
            {[
              ...houses,
              ...(accommodation&&!houses.includes(accommodation)&&!["Multiple Houses","Entire Estate","Camping","RV Site","Not Sure"].includes(accommodation)?[accommodation]:[]),
              "Multiple Houses",
              "Entire Estate",
              "Camping",
              "RV Site",
              "Not Sure",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        {event && (
          <>
            {field("Event type", "eventType")}
            {field("Preferred event date", "eventDate", "date")}
            <label>
              Indoor or outdoor?
              <select name="setting">
                <option value="">No preference yet</option>
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>Both</option>
              </select>
            </label>
            {field("Budget range", "budget")}
          </>
        )}
        <label className="full-field">
          Tell us about your plans *
          <textarea
            name="message"
            required
            rows={4}
            maxLength={6000}
            placeholder="The kind of experience you’re imagining…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span className="field-error" id="message-error">
              {errors.message}
            </span>
          )}
        </label>
        <div className="full-field">
          {field("How did you hear about us?", "source")}
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input
          name="consent"
          type="checkbox"
          required
          aria-invalid={!!errors.consent}
        />
        <span>
          I agree to the <Link href="/privacy">privacy policy</Link> and consent
          to PARMA by Nibha contacting me about this inquiry. *
        </span>
      </label>
      {errors.consent && <p className="field-error">{errors.consent}</p>}
      {status === "error" && (
        <p className="form-error" role="alert">
          {notice}
        </p>
      )}
      <button
        className="button submit-button"
        type="submit"
        disabled={status === "loading" || connected === false}
      >
        {status === "loading" ? (
          <>
            Sending your inquiry <LoaderCircle className="spin" size={18} />
          </>
        ) : (
          <>
            {connected === false ? "Inquiries not connected" : "Send your inquiry"}
          </>
        )}
      </button>
      <p className="fineprint">
        An inquiry is a conversation, not a confirmed booking. All experiences
        are subject to availability and applicable requirements.
      </p>
    </form>
  );
}
