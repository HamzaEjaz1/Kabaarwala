import { WHATSAPP } from '../data/rates'

/** Build wa.me link with optional campaign tag inside the message for tracking. */
export function whatsappUrl(message, campaign = 'website', { appendTag = true } = {}) {
  const body = appendTag
    ? `${message.trim()}\n\n(Sent via ${campaign} — kabaarwala.online)`
    : message.trim()
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`
}

export function quoteMessage({ item, kg, estimate }) {
  return [
    'Assalam o Alaikum! I want a pickup quote from Kabaarwala.online.',
    '',
    `Item: ${item}`,
    `Approx. weight: ${kg} kg`,
    `Estimated payout: Rs ${estimate.toLocaleString('en-PK')}`,
    'Please share today’s confirmed rate and next available slot.',
  ].join('\n')
}