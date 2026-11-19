export const SITE_URL = 'https://narendarhometuitions.com'

export const BUSINESS_NAME = 'Narendar Home Tuitions'
export const BRAND_NAME = 'Narendar Home Tuitions'
export const PRIMARY_AREA = 'Kistareddypet'
export const CITY = 'Kistareddypet'
export const REGION = 'Telangana'

export const PHONE_DISPLAY = '+91 63040 79622'
export const PHONE_RAW = '+916304079622'
export const PHONE_TEL = `tel:${PHONE_RAW}`

export const WHATSAPP_NUMBER = '916304079622'

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  `Hello ${BUSINESS_NAME}, I would like to ask about home tuition in ${PRIMARY_AREA}.`,
)

export function openWhatsApp(message: string): { opened: boolean; url: string } {
  const url = buildWhatsAppUrl(message)
  // Passing 'noopener' makes window.open always return null, which would hide popup blocking.
  const win = window.open(url, '_blank')
  if (win) win.opener = null
  return { opened: win !== null, url }
}

export const LOCATION = 'G7QV+W5 Patelguda, Telangana'
export const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=G7QV%2BW5+Patelguda%2C+Telangana'
export const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=G7QV%2BW5%20Patelguda%2C%20Telangana&output=embed'

export const SERVICE_AREAS = ['Kistareddypet', 'Hitech City'] as const

export const NEARBY_ENQUIRY_AREAS = [
  'Hitech City',
  'Madhapur',
  'Kondapur',
  'Gachibowli',
  'Hafeezpet',
  'Miyapur',
  'Kukatpally',
] as const
