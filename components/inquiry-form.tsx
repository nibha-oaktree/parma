"use client";
import Link from "@/components/site-link";
import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { interests } from "@/lib/content";
import { inquirySchema } from "@/lib/inquiry-validation";
export function InquiryForm({
  openForStays = false,
  defaultInterest = "",
  compact = false,
  publicContact,
  houses=["House 1","House 2","House 3","House 4","House 5"],
}: {
  openForStays?: boolean;
  defaultInterest?: string;
  compact?: boolean;
  publicContact?: { email?: string; phone?: string };
  houses?: string[];
}) {
  const general = "General Inquiry";
  const choices = openForStays ? interests : [general, ...interests.filter(x => x !== general)];
  const [interest, setInterest] = useState(openForStays ? defaultInterest : general);
  const [accommodation, setAccommodation] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "saved" | "uncertain" | "error"
  >("idle");
  const [notice, setNotice] = useState("");
  const [reference, setReference] = useState("");
  // A ref closes the gap before React commits its loading/terminal state.
  const submissionLocked = useRef(false);
  const [connected, setConnected] = useState<boolean | null>(null);
  const [availabilityError, setAvailabilityError] = useState(false);
  const publicEmail = (publicContact?.email || "").trim();
  const publicPhone = (publicContact?.phone || "").trim();
  const phoneTarget = publicPhone.replace(/[^+0-9]/g, "");
  const hasEmail = /^[^\s@<>:]+@[^\s@<>:]+\.[^\s@<>:]+$/.test(publicEmail);
  const hasPhone = /^[+0-9().\s-]+$/.test(publicPhone) && /^\+?[0-9]{3,15}$/.test(phoneTarget);
  const hasPublicContact = hasEmail || hasPhone;
  const started = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "success" || status === "saved" || status === "uncertain")
      confirmationRef.current?.focus();
  }, [status]);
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
      .then(async (r) => {
        if (!r.ok) throw new Error("Inquiry availability could not be checked.");
        const data = (await r.json()) as { connected?: unknown };
        if (typeof data.connected !== "boolean")
          throw new Error("Inquiry availability could not be checked.");
        return data.connected;
      })
      .then(setConnected)
      .catch(() => setAvailabilityError(true));
    return () => clearTimeout(timer);
  }, []);
  const event = [
    "Wedding",
    "Private Event",
    "Music or Dance Gathering",
  ].includes(interest);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submissionLocked.current || connected !== true) return;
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
    submissionLocked.current = true;
    setErrors({});
    setStatus("loading");
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = (await r.json()) as {
        error?: string;
        message?: string;
        saved?: boolean | null;
        reference?: string;
      };
      if (body.saved === true && body.reference) {
        setReference(body.reference);
        setStatus(r.ok ? "success" : "saved");
        setNotice(body.message || body.error || "Your inquiry has been saved.");
        return;
      }
      if (body.saved === false && !r.ok) {
        submissionLocked.current = false;
        setStatus("error");
        setNotice(body.error || "Your inquiry has not been saved or sent. Please try again later.");
        return;
      }
      // An incomplete response can follow a successful save. Do not invite a retry.
      setReference(body.reference || "");
      setStatus("uncertain");
      setNotice(body.message || body.error || "We could not confirm whether your inquiry was saved.");
    } catch {
      setStatus("uncertain");
      setNotice("The connection was interrupted. Your inquiry may have been saved.");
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
  if (status === "success" || status === "saved" || status === "uncertain")
    return (
      <div className="form-success" ref={confirmationRef} tabIndex={-1} role={status === "uncertain" ? "alert" : "status"}>
        {status !== "uncertain" && <Check size={38} />}
        <h3>{status === "uncertain" ? "Let’s check your inquiry." : status === "saved" ? "Your inquiry has been saved." : "Thank you for reaching out."}</h3>
        <p>{notice}</p>
        {reference && <p>Inquiry reference: <strong>{reference}</strong></p>}
        <p>Please do not submit this inquiry again. The property team can check its status if needed.</p>
        <p className="fineprint">{status === "uncertain" ? "No reservation was confirmed." : "This is an inquiry acknowledgment, not a confirmed reservation."}</p>
      </div>
    );
  const interestField = (
        <label>
          What are you interested in? *
          <select
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
            aria-invalid={!!errors.interest}
          >
            {openForStays && <option value="">Select your experience</option>}
            {choices.map((x) => (
              <option key={x} value={x}>{!openForStays && x === general ? "General inquiry" : x}</option>
            ))}
          </select>
          {errors.interest && (
            <span className="field-error">{errors.interest}</span>
          )}
        </label>
  );
  const emailLink = hasEmail && (
    <a className="button" href={`mailto:${publicEmail}?subject=${encodeURIComponent(interest || "General inquiry")}`}>Email us</a>
  );
  if (publicContact !== undefined && connected !== true)
    return (
      <div className={`inquiry-form inquiry-availability ${compact ? "compact" : ""}`}>
        {interestField}
        <div className="contact-details">
          {emailLink}
          {hasEmail && <a className="contact-address" href={`mailto:${publicEmail}`}>{publicEmail}</a>}
          {hasPhone && <a href={`tel:${phoneTarget}`}>Call PARMA: {publicPhone}</a>}
        </div>
        <p className="fineprint" role="status">
          {hasEmail ? "Choose a subject and send your message from your email app." :
            connected === null ? "Checking the inquiry form…" : hasPhone ? "Please call us with your question." : "The inquiry form is currently offline."}
        </p>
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
      {publicContact !== undefined && hasPublicContact && (
        <div className="contact-details">
          {hasEmail && <a href={`mailto:${encodeURIComponent(publicEmail)}`}>Email PARMA: {publicEmail}</a>}
          {hasPhone && <a href={`tel:${phoneTarget}`}>Call PARMA: {publicPhone}</a>}
        </div>
      )}
      {publicContact === undefined && (connected === false || availabilityError) && (
        <div className="connection-notice" role="status">
          {availabilityError
            ? "We couldn’t check online inquiries. Please return later to check whether the form is available. No inquiry has been saved or sent."
            : "Online inquiries are not available yet. This form cannot send or save your message. Please return once inquiries open."}
        </div>
      )}
      <div className="form-grid">
        {field("Full name", "name", "text", true)}
        {field("Email address", "email", "email", true)}
        {field("Phone number", "phone", "tel")}
        {interestField}
        {openForStays ? (
          <>
            {field("Preferred arrival", "arrival", "date")}
            {field("Preferred departure", "departure", "date")}
          </>
        ) : field("When would you like to come?", "arrival", "date")}
        {openForStays && <>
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
        </>}
        {event && (
          <>
            {field("Event type", "eventType")}
            {openForStays && field("Preferred event date", "eventDate", "date")}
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
          {emailLink}
        </p>
      )}
      <button
        className="button submit-button"
        type="submit"
        disabled={status === "loading" || connected !== true}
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
