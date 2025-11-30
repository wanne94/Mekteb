export { cn } from "./cn"

import { isSunday, nextSunday } from "date-fns"

/**
 * Vraća datum narednog časa (sljedeća nedjelja).
 * Ako je danas nedjelja, vraća današnji datum.
 */
export function getNextClassDate(): Date {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return isSunday(today) ? today : nextSunday(today)
}
