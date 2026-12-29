// Shared by the contact, registration and partner forms.

/** Field name → the question as visitors see it, read from the form's <label for="…"> elements. */
export function fieldLabels(form: HTMLFormElement, extra: Record<string, string> = {}): Record<string, string> {
  const labels: Record<string, string> = {};
  form.querySelectorAll('label[for]').forEach((l) => {
    const input = document.getElementById(l.getAttribute('for')!) as HTMLInputElement | null;
    if (input?.name) labels[input.name] = l.textContent!.replace('(optional)', '').replace(/\s+/g, ' ').trim();
  });
  return { ...labels, ...extra };
}

/** One value per field (ticked boxes are joined with ", "), plus the labels so the sheet gets readable headings. */
export function toParams(data: FormData, labels: Record<string, string>): URLSearchParams {
  const params = new URLSearchParams();
  for (const key of new Set(data.keys())) params.set(key, data.getAll(key).map(String).join(', '));
  params.set('_labels', JSON.stringify(labels));
  // Field order as on the form: the Google script receives fields unordered and uses this for its columns.
  params.set('_order', JSON.stringify([...new Set(data.keys())]));
  return params;
}

/** Sends a submission to the Google Sheets script (or Formspree). Throws if it wasn't accepted. */
export async function send(endpoint: string, params: URLSearchParams): Promise<void> {
  const res = await fetch(endpoint, { method: 'POST', body: params, headers: { Accept: 'application/json' } });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || out.ok === false) throw new Error(`Not accepted (${res.status})`);
}
