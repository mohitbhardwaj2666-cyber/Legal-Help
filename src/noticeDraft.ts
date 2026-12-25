const label = 'DRAFT — NOT REVIEWED — NOT FOR DISPATCH';
const form = document.querySelector<HTMLFormElement>('#notice-draft-form');
const category = document.querySelector<HTMLSelectElement>('#notice-category');
const sender = document.querySelector<HTMLTextAreaElement>('#notice-sender');
const recipient = document.querySelector<HTMLTextAreaElement>('#notice-recipient');
const facts = document.querySelector<HTMLTextAreaElement>('#notice-facts');
const requestedAction = document.querySelector<HTMLTextAreaElement>('#notice-requested-action');
const output = document.querySelector<HTMLElement>('#notice-draft-output');
const draft = document.querySelector<HTMLTextAreaElement>('#notice-draft-text');
const download = document.querySelector<HTMLButtonElement>('#notice-draft-download');

if (form && category && sender && recipient && facts && requestedAction && output && draft && download) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    draft.value = [
      label,
      `From\n${sender.value.trim()}`,
      `To\n${recipient.value.trim()}`,
      `Subject\n${category.value}`,
      `Facts in date order\n${facts.value.trim()}`,
      `Requested action\n${requestedAction.value.trim()}`,
    ].join('\n\n');
    output.hidden = false;
    draft.focus();
  });

  download.addEventListener('click', () => {
    const text = draft.value.trim();
    if (!text) return;
    const markedDraft = text.startsWith(label) ? text : `${label}\n\n${text}`;
    const url = URL.createObjectURL(new Blob([markedDraft + '\n'], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'legal-notice-draft.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  form.hidden = false;
}
