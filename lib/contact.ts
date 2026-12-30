export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactLimits = {
  name: 100,
  email: 254,
  subject: 120,
  message: 3000,
} satisfies Record<ContactField, number>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function isContactEmail(value: string) {
  const [local] = value.split("@");
  return (
    value.length <= contactLimits.email &&
    local.length <= 64 &&
    !local.startsWith(".") &&
    !local.endsWith(".") &&
    !local.includes("..") &&
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(
      value,
    )
  );
}

export function validateContact(input: unknown): {
  values: ContactValues;
  errors: ContactErrors;
} {
  const values = { ...emptyContact };
  const errors: ContactErrors = {};
  const body =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};

  for (const field of contactFields) {
    const raw = body[field];
    values[field] = typeof raw === "string" ? raw.trim() : "";
    if (typeof raw === "string" && raw.length > contactLimits[field]) {
      errors[field] = `Use at most ${contactLimits[field]} characters.`;
    }
  }

  if (!values.name) errors.name ??= "Please enter your name.";
  else if (/[\r\n\u0000-\u001f]/.test(values.name))
    errors.name ??= "Enter your name on one line.";
  if (!values.email) errors.email ??= "Please enter your email address.";
  else if (!isContactEmail(values.email))
    errors.email ??= "Enter a valid email address.";
  if (!values.subject) errors.subject ??= "Please enter a subject.";
  else if (/[\r\n\u0000-\u001f]/.test(values.subject))
    errors.subject ??= "Enter your subject on one line.";
  if (!values.message) errors.message ??= "Please enter a message.";

  return { values, errors };
}

export type ContactResult = {
  ok: boolean;
  message: string;
  fieldErrors?: ContactErrors;
};
