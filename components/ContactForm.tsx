"use client";

import { useRef, useState, type FormEvent, type ChangeEvent } from "react";
import {
  contactFields,
  contactLimits,
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactResult,
  type ContactValues,
} from "../lib/contact";

const fieldLabels = {
  name: "Your name",
  email: "Email address",
  subject: "Subject",
  message: "Message",
} satisfies Record<ContactField, string>;

const placeholders = {
  name: "Jane Doe",
  email: "jane@example.com",
  subject: "A project or opportunity",
  message: "Tell me what you have in mind…",
} satisfies Record<ContactField, string>;

function focusInvalid(form: HTMLFormElement, errors: ContactErrors) {
  const first = contactFields.find((field) => errors[field]);
  const element = first && form.elements.namedItem(first);
  if (element instanceof HTMLElement) element.focus();
}

type Feedback = { kind: "success" | "error"; message: string; id: number };

export default function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [website, setWebsite] = useState("");
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const sending = useRef(false);
  const feedbackNumber = useRef(0);
  const { errors } = validateContact(values);

  function showFeedback(kind: Feedback["kind"], message: string) {
    feedbackNumber.current += 1;
    setFeedback({ kind, message, id: feedbackNumber.current });
  }

  function update(field: ContactField, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setServerErrors((previous) => ({ ...previous, [field]: undefined }));
    setFeedback(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    setAttempted(true);
    setServerErrors({});
    setFeedback(null);
    const validated = validateContact(values);
    if (Object.keys(validated.errors).length) {
      showFeedback("error", "Please check the highlighted fields.");
      focusInvalid(form, validated.errors);
      return;
    }

    sending.current = true;
    setPending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validated.values, website }),
        signal: controller.signal,
      });
      const result = (await response
        .json()
        .catch(() => null)) as ContactResult | null;
      if (response.ok && result?.ok === true) {
        setValues(emptyContact);
        setWebsite("");
        setTouched({});
        setAttempted(false);
        showFeedback(
          "success",
          result.message || "Your message has been sent. Thank you!",
        );
      } else {
        const fieldErrors = result?.fieldErrors ?? {};
        setServerErrors(fieldErrors);
        showFeedback(
          "error",
          result?.message ||
            "Your message could not be sent. Please try again or email me directly.",
        );
        focusInvalid(form, fieldErrors);
      }
    } catch (error) {
      showFeedback(
        "error",
        error instanceof DOMException && error.name === "AbortError"
          ? "The request took too long. Your message is still here. Please try again or email me directly."
          : "The connection failed. Your details are still here — please try again.",
      );
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
      setPending(false);
    }
  }

  function renderField(field: ContactField) {
    const error =
      serverErrors[field] ||
      (attempted || touched[field] ? errors[field] : undefined);
    const id = `contact-${field}`;
    const describedBy = error
      ? `${id}-error`
      : field === "message"
        ? `${id}-count`
        : undefined;
    const shared = {
      id,
      name: field,
      value: values[field],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        update(field, event.target.value),
      onBlur: () => setTouched((previous) => ({ ...previous, [field]: true })),
      placeholder: placeholders[field],
      maxLength: contactLimits[field],
      required: true,
      readOnly: pending,
      "aria-invalid": Boolean(error),
      "aria-describedby": describedBy,
    };
    return (
      <div
        key={field}
        className={`contact-field ${field === "subject" || field === "message" ? "contact-field-wide" : ""}`}
      >
        <label htmlFor={id}>
          {fieldLabels[field]}{" "}
          <span className="required-mark" aria-hidden="true">
            *
          </span>
        </label>
        {field === "message" ? (
          <textarea {...shared} rows={5} />
        ) : (
          <input
            {...shared}
            type={field === "email" ? "email" : "text"}
            autoComplete={
              field === "name" ? "name" : field === "email" ? "email" : "off"
            }
          />
        )}
        <div className="contact-field-meta">
          {error && (
            <span id={`${id}-error`} className="contact-field-error">
              {error}
            </span>
          )}
          {field === "message" && (
            <span id={`${id}-count`} className="contact-count">
              {values.message.length}/{contactLimits.message}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      noValidate
      aria-labelledby="contact-form-title"
      aria-busy={pending}
    >
      <div className="contact-form-heading">
        <h3 id="contact-form-title">
          Send a message<span>.</span>
        </h3>
        <p>Tell me a little about what you have in mind.</p>
      </div>
      <div className="contact-inputs">{contactFields.map(renderField)}</div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website (leave blank)</label>
        <input
          id="contact-website"
          name="website"
          autoComplete="off"
          tabIndex={-1}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <button
        type="submit"
        className="contact-submit pill primary"
        disabled={pending}
      >
        {pending ? "Sending…" : "Send message"}
        {pending ? (
          <span className="contact-spinner" aria-hidden="true" />
        ) : (
          <span aria-hidden="true">↗</span>
        )}
      </button>
      <div
        className="contact-feedback-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {feedback && (
          <div
            key={feedback.id}
            className={`contact-feedback ${feedback.kind}`}
          >
            <span className="contact-feedback-icon" aria-hidden="true">
              {feedback.kind === "success" ? "✓" : "!"}
            </span>
            <p>{feedback.message}</p>
          </div>
        )}
      </div>
    </form>
  );
}
