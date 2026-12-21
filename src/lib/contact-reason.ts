/**
 * Contact page: preselect the "Reason for Inquiry" dropdown from a `?reason=` link.
 *
 * The Resources "Pick your path" band links to /contact?reason=Credit and
 * /contact?reason=Tax. The contact form is server-rendered markup, so the
 * selection is applied to the existing select (name="message",
 * id="general-message") after mount. Nothing else about the field changes:
 * same name/id, same required validation, same submit handler reading
 * formDataObj.get("message"), so the preselected value is what submits.
 */
export function installContactReasonPreselect(): void {
  const select = document.querySelector<HTMLSelectElement>("#general-message");
  if (!select) return;

  const reason = new URLSearchParams(window.location.search).get("reason");
  if (!reason) return;

  const wanted = reason.trim().toLowerCase();
  const match = Array.from(select.options).find(
    (option) => option.value.trim().toLowerCase() === wanted,
  );
  // Invalid or absent values leave the placeholder in place.
  if (!match) return;

  select.value = match.value;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}
