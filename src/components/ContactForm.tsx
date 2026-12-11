import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "./ui/button";

type FieldName = "name" | "email" | "phone" | "date" | "message";

type Errors = Partial<Record<FieldName, string>>;

type Status = "idle" | "invalid" | "sending" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const date = String(data.get("date") ?? "").trim();

  if (!name) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Enter an email address that includes @ and a domain.";
  if (date && Number.isNaN(Date.parse(date))) errors.date = "Enter a date, or leave this blank.";
  if (!message) errors.message = "Enter a message.";
  return errors;
}

const fields: { name: FieldName; label: string; optional?: boolean; hint?: string }[] = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone", optional: true },
  { name: "date", label: "Event date", optional: true, hint: "The day you need makeup, if you know it." },
  { name: "message", label: "Message" },
];

/**
 * Posted to Netlify Forms. The static form in this prerender, and the copy in
 * public/__forms.html, are what Netlify detects at deploy time. A notification
 * address still has to be set in the Netlify form settings.
 */
export default function ContactForm() {
  const formId = useId();
  const statusRef = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("bot-field") ?? "").trim()) return;

    const next = validate(data);
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("invalid");
      const first = Object.keys(next)[0];
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const control = form.querySelector<HTMLElement>(`[name="${first}"]`);
          control?.focus({ preventScroll: true });
          control?.scrollIntoView({ block: "center", inline: "nearest" });
        });
      });
      return;
    }

    const body = new URLSearchParams();
    data.forEach((value, key) => body.append(key, String(value)));
    setStatus("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="form"
      name="contact"
      method="POST"
      action="/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      aria-busy={status === "sending"}
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />

      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${formId}-bot`}>Do not fill this in</label>
        <input id={`${formId}-bot`} type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "success" ? (
        <p className="form-status" data-kind="success" role="status" tabIndex={-1} ref={statusRef}>
          Thank you. Your message has been sent.
        </p>
      ) : (
        <>
          {fields.map((field) => {
            const error = errors[field.name];
            const errorId = `${formId}-${field.name}-error`;
            const hintId = field.hint ? `${formId}-${field.name}-hint` : undefined;
            const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined;
            const inputId = `${formId}-${field.name}`;
            const shared = {
              id: inputId,
              name: field.name,
              "aria-invalid": error ? true : undefined,
              "aria-describedby": describedBy,
              disabled: status === "sending",
            };

            return (
              <div className="field" data-invalid={error ? "true" : undefined} key={field.name}>
                <label htmlFor={inputId}>
                  {field.label}
                  {field.optional ? <span className="optional"> (optional)</span> : null}
                </label>
                {field.hint ? (
                  <p className="field-hint" id={hintId}>
                    {field.hint}
                  </p>
                ) : null}
                {field.name === "message" ? (
                  <textarea {...shared} rows={6} autoComplete="off" />
                ) : (
                  <input
                    {...shared}
                    type={
                      field.name === "email" ? "email" : field.name === "date" ? "date" : field.name === "phone" ? "tel" : "text"
                    }
                    autoComplete={
                      field.name === "name" ? "name" : field.name === "email" ? "email" : field.name === "phone" ? "tel" : "off"
                    }
                  />
                )}
                {error ? (
                  <p className="field-error" id={errorId} role="alert">
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}

          {status === "invalid" ? (
            <p className="form-status" data-kind="error" role="alert">
              Some fields need attention. They are marked above.
            </p>
          ) : null}

          {status === "error" ? (
            <p className="form-status" data-kind="error" role="alert" tabIndex={-1} ref={statusRef}>
              The message could not be sent. Try again, or <a className="inline-link" href="/booking">book a date</a>.
            </p>
          ) : null}

          <div className="actions">
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending" : "Send message"}
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
