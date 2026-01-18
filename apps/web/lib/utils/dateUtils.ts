// Helper funkcije za rad sa datumima
import { format } from "date-fns"
import { bs, de } from "date-fns/locale"

/**
 * Konvertuje datum iz formata dd.mm.yyyy u ISO format (yyyy-mm-dd)
 * @param dateString - Datum u formatu dd.mm.yyyy (npr. "15.03.2010")
 * @returns Datum u ISO formatu (npr. "2010-03-15")
 */
export function convertDateToISO(dateString: string): string {
  const [day, month, year] = dateString.split(".")
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`
}

/**
 * Konvertuje datum iz ISO formata (yyyy-mm-dd) u format dd.mm.yyyy
 * @param isoDateString - Datum u ISO formatu (npr. "2010-03-15")
 * @returns Datum u formatu dd.mm.yyyy (npr. "15.03.2010")
 */
export function convertISOToDate(isoDateString: string): string {
  const [year, month, day] = isoDateString.split("-")
  return `${day}.${month}.${year}`
}

/**
 * Formatira datum iz ISO formata u čitljiv format
 * @param isoDateString - Datum u ISO formatu (npr. "2010-03-15")
 * @param locale - Locale za formatiranje: "bs" ili "de" (default: "bs")
 * @returns Formatiran datum (npr. "15. januar 2024")
 */
export function formatDate(isoDateString: string, locale: string = "bs"): string {
  const date = new Date(isoDateString)
  const dateLocale = locale === "de" ? de : bs
  return format(date, "d. MMMM yyyy", { locale: dateLocale })
}

/**
 * Formatira datum i vrijeme iz ISO formata u čitljiv format
 * @param isoDateString - Datum u ISO formatu (npr. "2024-03-15T14:30:00.000Z")
 * @param locale - Locale za formatiranje: "bs" ili "de" (default: "bs")
 * @returns Formatiran datum i vrijeme (npr. "15. januar 2024, 14:30")
 */
export function formatDateTime(isoDateString: string, locale: string = "bs"): string {
  const date = new Date(isoDateString)
  const dateLocale = locale === "de" ? de : bs
  return format(date, "d. MMMM yyyy, HH:mm", { locale: dateLocale })
}

/**
 * Formatira datum u pun format sa danom u sedmici
 * @param isoDateString - Datum u ISO formatu (npr. "2024-03-15")
 * @param locale - Locale za formatiranje: "bs" ili "de" (default: "bs")
 * @returns Formatiran datum sa danom (npr. "subota, 18. januar 2026")
 */
export function formatDateFull(isoDateString: string, locale: string = "bs"): string {
  const date = new Date(isoDateString)
  const dateLocale = locale === "de" ? de : bs
  return format(date, "EEEE, d. MMMM yyyy", { locale: dateLocale })
}

/**
 * Formatira datum u kratki format dd.mm.yyyy
 * @param isoDateString - Datum u ISO formatu (npr. "2024-03-15")
 * @returns Datum u formatu dd.mm.yyyy (npr. "15.03.2024")
 */
export function formatDateShort(isoDateString: string): string {
  return convertISOToDate(isoDateString)
}

/**
 * Standardni format datuma dd.mm.yyyy - fleksibilna verzija
 * Prihvata Date objekt, ISO string, ili bilo koji validan datum string
 * @param date - Date objekt ili datum string
 * @returns Datum u formatu dd.mm.yyyy (npr. "15.01.2026")
 */
export function formatDateStandard(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date

  if (isNaN(d.getTime())) {
    return "Nevažeći datum"
  }

  const day = d.getDate().toString().padStart(2, "0")
  const month = (d.getMonth() + 1).toString().padStart(2, "0")
  const year = d.getFullYear()

  return `${day}.${month}.${year}`
}

/**
 * Provjeri da li je datum validan
 * @param dateString - Datum u formatu dd.mm.yyyy
 * @returns true ako je datum validan, false ako nije
 */
export function isValidDate(dateString: string): boolean {
  const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/
  if (!dateRegex.test(dateString)) return false

  const [, day, month, year] = dateString.match(dateRegex) || []
  const dayNum = parseInt(day, 10)
  const monthNum = parseInt(month, 10)
  const yearNum = parseInt(year, 10)

  // Provjeri validnost datuma
  if (monthNum < 1 || monthNum > 12) return false
  if (dayNum < 1 || dayNum > 31) return false
  if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false

  // Dodatna provjera za dane u mjesecu
  const daysInMonth = new Date(yearNum, monthNum, 0).getDate()
  if (dayNum > daysInMonth) return false

  return true
}

/**
 * Izračunaj godine starosti na osnovu datuma rođenja
 * @param dateOfBirth - Datum rođenja u ISO formatu ili dd.mm.yyyy
 * @returns Broj godina
 */
export function calculateAge(dateOfBirth: string): number {
  // Ako je u formatu dd.mm.yyyy, konvertuj u ISO
  const isoDate = dateOfBirth.includes(".") ? convertDateToISO(dateOfBirth) : dateOfBirth

  const birthDate = new Date(isoDate)
  const today = new Date()

  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}
