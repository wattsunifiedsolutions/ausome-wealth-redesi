// Tax request form -> CRM tracking.
//
// The tax request form posts through the same CRM tracking endpoint the VIP
// waitlist uses in this project. It runs from a capture-phase submit listener so
// the tax request payload (full name split, service, tax year, states, income
// types, dependents) is sent once, instead of the generic fallback payload.

const TRACKING_ID = "tk_a75f9e2f1ffc4de69f6a26aecf1b15ec";
const LOCATION_ID = "BCoT0DBVqbMpl2fQJv1y";
const PROJECT_ID = "1795100135767119492";

const FIELD = {
  service: "uy1IE2kYc940Z1ys5Iow",
  taxYear: "HLVAUmF1TnVde81jt5OJ",
  states: "lOYxOj2viG0tbElNbfCj",
  incomeTypes: "4farrYfzjJRuin75nZC1",
  dependents: "QtAQXfLG9t1Oo4kSTU1B",
} as const;

// The tax request form (and the Compare cards on the Tax page) pass a service
// slug. Send the readable service name to the CRM so the 10K Plus tier is
// recorded as "10K Plus" rather than the raw slug.
const SERVICE_LABELS: Record<string, string> = {
  personal: "Personal Tax Preparation",
  student: "Student Tax Preparation",
  business: "Business & Self-Employed Taxes",
  amended: "Fix a Filed Return / Amended",
  "10k-plus": "10K Plus",
  "not-sure": "Not sure, help me choose",
};

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<string, unknown>;
    formLabels: Record<string, string>;
  },
  customFields: Record<string, { value?: unknown; label: string }> = {},
) => {
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined || field.value === "") continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }
  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }
  const body = new FormData();
  body.append("event", JSON.stringify(eventPayload));
  // Cross-origin endpoint without CORS headers: no-cors keeps the delivery
  // fire-and-forget so a resolved promise means "sent", not "readable".
  return fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    mode: "no-cors",
    body,
  })
    .then(
      () => ({ ok: true }),
      () => ({ ok: false }),
    )
    .catch(() => ({ ok: false }));
};

const handleSubmit = async (event: Event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || form.id !== "tax-request-form") return;

  event.preventDefault();
  event.stopPropagation();

  const submit = form.querySelector<HTMLButtonElement>("#tr-submit");
  const status = form.querySelector<HTMLElement>("#tr-status");
  if (form.dataset["trSubmitting"] === "1") return;
  form.dataset["trSubmitting"] = "1";
  if (submit) submit.disabled = true;
  if (status) {
    status.hidden = false;
    status.textContent = "Sending your tax request\u2026";
  }

  const data = new FormData(form);
  const text = (key: string) => (data.get(key) || "").toString().trim();
  const fullName = text("full_name");
  const parts = fullName ? fullName.split(/\s+/) : [];
  const first_name = parts[0] || "";
  const last_name = parts.slice(1).join(" ");
  const email = text("email");
  const phone = text("phone");
  const notes = text("notes");
  const incomeTypes = data.getAll("income").map(String);

  // Never send an empty tax request: the CRM needs a reachable contact, and a
  // silent no-op would lose the lead. The inputs also carry `required`, so the
  // browser blocks this first; this guard covers programmatic submits.
  if (!first_name || !email || !phone) {
    if (status) {
      status.hidden = false;
      status.className = "diy-cb-status diy-cb-error";
      status.textContent =
        "Please add your full name, email, and phone number so we can reach you about your tax request.";
    }
    form.dataset["trSubmitting"] = "";
    if (submit) submit.disabled = false;
    return;
  }

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "tax-request",
    formData: {
      ...(first_name && { first_name }),
      ...(last_name && { last_name }),
      ...(email && { email }),
      ...(phone && { phone }),
      ...(notes && { calendar_notes: notes }),
    },
    formLabels: {
      ...(first_name && { first_name: "First Name" }),
      ...(last_name && { last_name: "Last Name" }),
      ...(email && { email: "Email" }),
      ...(phone && { phone: "Phone" }),
      ...(notes && { calendar_notes: "Anything Else" }),
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "Tax Request",
    },
  };

  const customFields: Record<string, { value?: unknown; label: string }> = {};
  const service = text("service");
  const taxYear = text("tax_year");
  const states = text("states");
  const dependents = text("dependents");
  if (service)
    customFields[FIELD.service] = { value: SERVICE_LABELS[service] ?? service, label: "Service" };
  if (taxYear) customFields[FIELD.taxYear] = { value: taxYear, label: "Tax Year" };
  if (states) customFields[FIELD.states] = { value: states, label: "States" };
  if (incomeTypes.length)
    customFields[FIELD.incomeTypes] = { value: incomeTypes.join(", "), label: "Income Types" };
  if (dependents) customFields[FIELD.dependents] = { value: dependents, label: "Dependents" };

  try {
    const result = await postTrackingEvent(trackingPayload, customFields);
    if (status) {
      status.hidden = false;
      status.textContent = result.ok
        ? "Your tax request was received. No payment is due now. We will review what you are filing, confirm the right service, and share secure next steps for documents."
        : "We could not send your request. Please try again or call us at 470-516-1141.";
    }
  } finally {
    form.dataset["trSubmitting"] = "";
    if (submit) submit.disabled = false;
  }
};

let installed = false;

export function installTaxRequestTracking() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener("submit", handleSubmit, true);
}
