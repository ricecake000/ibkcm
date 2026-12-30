export const dotDate = (date: string) => date.replaceAll('-', '.')
export const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })

export function toAsciiDigits(value: string) {
  return value.replace(/[၀-၉]/g, (digit) => String(digit.charCodeAt(0) - 0x1040))
}

export function isValidPhone(value: string) {
  const phone = toAsciiDigits(value.trim())
  return /^\+?[\d ().-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, ''))
}
