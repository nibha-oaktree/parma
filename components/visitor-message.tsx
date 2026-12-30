"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { inquirySchema } from "@/lib/inquiry-validation";

type Receipt = { saved?: boolean | null; error?: string; reference?: string; emailAccepted?: boolean };

export function MessageForm({ email, small = false }: { email: string; small?: boolean }) {
  const id = useId();
  const started = useRef(0);
  const locked = useRef(false);
  const [mode, setMode] = useState<"checking" | "disabled" | "review" | "connected">("checking");
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [receipt, setReceipt] = useState("");
  const result = useRef<HTMLDivElement>(null);
  const subject = small ? "Say hello" : "General Inquiry";
  const mail = "mailto:" + email + "?subject=" + encodeURIComponent(subject);
  const fallback = email && <a className="estate-outline" href={mail}>Email us</a>;

  useEffect(() => {
    const abort = new AbortController();
    started.current = Date.now();
    fetch("/api/inquiries",{signal:abort.signal,cache:"no-store"})
      .then(async r => {
        if (!r.ok) throw Error();
        const options = await r.json() as { mock?: boolean; connected?: boolean };
        setMode(options.mock === true ? "review" : options.connected === true ? "connected" : "disabled");
      })
      .catch(() => { if (!abort.signal.aborted) setMode("disabled"); });
    return () => abort.abort();
  }, []);
  useEffect(() => { if (receipt) result.current?.focus(); }, [receipt]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current || mode === "disabled" || mode === "checking") return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = inquirySchema.safeParse({
      ...values, channel:small ? "hello" : "contact", interest:"General Inquiry",
      consent:true, startedAt:started.current,
    });
    if (!parsed.success) {
      const next: Record<string,string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      const first = form.elements.namedItem(["name","email","message"].find(key=>next[key]) || Object.keys(next)[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    locked.current = true;
    setBusy(true);
    setNotice("");
    setErrors({});
    try {
      if (mode === "review") {
        setReceipt("Preview only. Nothing was saved or emailed.");
        return;
      }
      const response = await fetch("/api/inquiries", {
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(parsed.data),
      });
      const data:Receipt = await response.json();
      if (data.saved && data.reference) {
        setReceipt(data.emailAccepted
          ? "Your message was saved. We’ll reply as soon as we can."
          : "Your message was saved, but we couldn’t confirm email delivery. Please keep your reference and avoid sending it again.");
        setNotice("Reference: "+data.reference);
      } else if (data.saved === false) {
        locked.current = false;
        setNotice(data.error || "Nothing was saved. Please try again.");
      } else {
        setReceipt("We couldn’t confirm whether the message was saved. Please email us before trying again.");
        if (data.reference) setNotice("Reference: "+data.reference);
      }
    } catch {
      setReceipt("The connection was interrupted. Your message may have been saved. Please email us before trying again.");
    } finally {
      setBusy(false);
    }
  }

  if (mode === "disabled") return <div className="guest-form"><p>The form is unavailable right now.</p>{fallback}</div>;
  if (receipt) return (
    <div tabIndex={-1} ref={result} role="status" className="guest-form">
      <h2>Thank you</h2><p>{receipt}</p>
      {notice && <strong>{notice}</strong>}
      {fallback}
    </div>
  );

  return (
    <form className="guest-form" onSubmit={submit} noValidate>
      {!small && <label>Your name
        <input name="name" autoComplete="name" required maxLength={120}
          aria-invalid={!!errors.name} aria-describedby={errors.name?id+"-name":undefined} />
        {errors.name && <span id={id+"-name"}>{errors.name}</span>}
      </label>}
      <label>Your email
        <input name="email" type="email" autoComplete="email" required maxLength={254}
          aria-invalid={!!errors.email} aria-describedby={errors.email?id+"-email":undefined} />
        {errors.email && <span id={id+"-email"}>{errors.email}</span>}
      </label>
      <label>Your message
        <textarea name="message" rows={small?4:6} maxLength={6000} required
          aria-invalid={!!errors.message} aria-describedby={errors.message?id+"-message":undefined} />
        {errors.message && <span id={id+"-message"}>{errors.message}</span>}
      </label>
      <input type="hidden" name="source" value={small?"Say hello":"Get in touch"} />
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <p className="guest-policy">By sending, you agree to our <a href="/privacy">privacy policy</a>.</p>
      {mode==="review" && <p className="guest-policy">Test only. Nothing will be saved or emailed.</p>}
      {notice && <p role="alert">{notice} {fallback}</p>}
      <button className="estate-action" disabled={busy||mode==="checking"} type="submit">
        {busy ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function SayHello({ email, whatsapp, forms }: { email: string; whatsapp?: string; forms: boolean }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(()=>{dialog.current?.close()},[path]);
  if (path.replace(/\/+$/,"")==="/contact") return null;
  return (
    <>
      <button className="guest-bubble" type="button" aria-label="Say hello" aria-haspopup="dialog"
        ref={opener} onClick={()=>{setOpen(true);dialog.current?.showModal()}}>
        <MessageCircle size={23} aria-hidden="true" />
      </button>
      <dialog className="guest-window" ref={dialog} aria-labelledby="hello-heading"
        onClose={()=>{setOpen(false);opener.current?.focus()}}>
        <button className="guest-close" type="button" aria-label="Close Say hello"
          onClick={()=>dialog.current?.close()}><X aria-hidden="true" /></button>
        <h2 id="hello-heading">Say hello</h2>
        {forms ? <p>We&apos;ll reply as soon as we can.</p> : (
          <p><a href={"mailto:" + email}>{email}</a></p>
        )}
        {forms && whatsapp && (
          <div className="guest-methods">
            <button type="button" className="estate-outline" onClick={()=>dialog.current?.querySelector<HTMLInputElement>("input[name=email]")?.focus()}>Message</button>
            <a className="estate-outline" href={whatsapp} rel="noopener noreferrer" target="_blank">WhatsApp</a>
          </div>
        )}
        {forms && open && <MessageForm email={email} small />}
      </dialog>
    </>
  );
}
