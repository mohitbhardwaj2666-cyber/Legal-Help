const form = document.querySelector<HTMLFormElement>('#notice-intake-form');
const review = document.querySelector<HTMLElement>('#notice-intake-review');
const heading = document.querySelector<HTMLElement>('#notice-review-heading');
const summary = document.querySelector<HTMLElement>('#notice-intake-summary');
const copy = document.querySelector<HTMLButtonElement>('#notice-intake-copy');
const status = document.querySelector<HTMLElement>('#notice-intake-status');

const fields = [
  ['Notice type', 'notice-category'],
  ['Your name', 'notice-sender-name'],
  ['Recipient name', 'notice-recipient-name'],
  ['Your address', 'notice-sender-address'],
  ['Recipient address', 'notice-recipient-address'],
  ['Facts and dates', 'notice-facts'],
  ['Relief sought', 'notice-requested-action'],
  ['Requested response period (days)', 'notice-response-days'],
] as const;

if (form && review && heading && summary && copy && status) {
  form.addEventListener('input', () => {
    review.hidden = true;
    const field = document.activeElement;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('');
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required]:not([type="checkbox"]), textarea[required]')) {
      if (!field.value.trim()) {
        field.setCustomValidity('Please complete this field.');
        field.reportValidity();
        return;
      }
    }
    const answers = fields.flatMap(([label, id]) => {
      const field = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
      const value = field?.value.trim();
      return value ? [`${label}\n${value}`] : [];
    });
    summary.textContent = ['Legal notice intake for chambers review', ...answers].join('\n\n');
    status.textContent = '';
    review.hidden = false;
    heading.focus();
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summary.textContent ?? '');
      status.textContent = 'Intake copied. You can paste it into your WhatsApp conversation with the chambers.';
    } catch {
      status.textContent = 'You can select and copy the intake details above.';
    }
  });
  form.hidden = false;
}
