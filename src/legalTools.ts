type Control = HTMLInputElement | HTMLTextAreaElement

const intake = document.querySelector<HTMLFormElement>('#document-intake')
const review = document.querySelector<HTMLElement>('#document-review')
const summary = document.querySelector<HTMLElement>('#document-summary')
const heading = document.querySelector<HTMLElement>('#review-heading')
const copy = document.querySelector<HTMLButtonElement>('#document-copy')
const status = document.querySelector<HTMLElement>('#document-status')

if (intake && review && summary && heading && copy && status) {
  intake.addEventListener('input', event => {
    review.hidden = true
    const input = event.target
    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.setCustomValidity('')
  })

  intake.addEventListener('submit', event => {
    event.preventDefault()
    const fields = Array.from(intake.querySelectorAll<Control>('[data-label]'))
    const blank = fields.find(field => field.required && !field.value.trim())
    if (blank) {
      blank.setCustomValidity('Please complete this field.')
      blank.reportValidity()
      return
    }
    const answers = fields.flatMap(field => {
      if (field instanceof HTMLInputElement && field.type === 'radio' && !field.checked) return []
      const value = field.value.trim()
      return value ? [`${field.dataset.label}\n${value}`] : []
    })
    summary.textContent = [`${intake.dataset.service} intake for chambers review`, ...answers].join('\n\n')
    status.textContent = ''
    review.hidden = false
    heading.focus()
  })

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summary.textContent ?? '')
      status.textContent = 'Intake copied. Paste it into your conversation with the chambers when you are ready.'
    } catch {
      status.textContent = 'Select and copy the intake details above.'
    }
  })
  intake.hidden = false
}

const timeline = document.querySelector<HTMLFormElement>('#cheque-timeline')
const bankDate = document.querySelector<HTMLInputElement>('#bank-information-date')
const receivedDate = document.querySelector<HTMLInputElement>('#notice-received-date')
const result = document.querySelector<HTMLElement>('#cheque-timeline-result')

if (timeline && bankDate && receivedDate && result) {
  const formatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const daysAfter = (date: Date, days: number) => formatter.format(new Date(date.getTime() + days * 86400000))
  timeline.addEventListener('input', () => {
    receivedDate.setCustomValidity('')
    result.replaceChildren()
  })
  timeline.addEventListener('submit', event => {
    event.preventDefault()
    const bank = bankDate.valueAsDate
    const received = receivedDate.valueAsDate
    if (!bank) return
    if (received && received < bank) {
      receivedDate.setCustomValidity('Notice receipt cannot precede the bank information date in this estimate.')
      receivedDate.reportValidity()
      return
    }
    const milestones = [`Estimated last date to give written demand notice (30 days from bank information): ${daysAfter(bank, 30)}.`]
    if (received) {
      milestones.push(`Estimated end of payment window (15 days from receipt): ${daysAfter(received, 15)}.`)
      milestones.push(`Estimated date cause of action may arise if payment is not made: ${daysAfter(received, 16)}.`)
    }
    result.replaceChildren(...milestones.map(text => {
      const paragraph = document.createElement('p')
      paragraph.textContent = text
      return paragraph
    }))
  })
  timeline.hidden = false
}
