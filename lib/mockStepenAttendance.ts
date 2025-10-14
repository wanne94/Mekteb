// Mock podaci za prisustvo po stepenima i datumima
// Struktura: Za svaki stepen, lista dana mekteba sa prisustvom učenika

export interface StepenAttendanceDay {
  stepenId: number;
  date: string; // ISO format: "2025-10-13"
  records: {
    studentId: number;
    present: boolean;
  }[];
}

// Helper funkcija za generisanje datuma unazad
function getDaysAgo(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split("T")[0];
}

// Mock podaci - posljednjih 15 dana mekteba za sve stepene
export const stepenAttendanceData: StepenAttendanceDay[] = [
  // ========== STEPEN 1 ==========
  // Danas
  {
    stepenId: 1,
    date: getDaysAgo(0),
    records: [
      { studentId: 1, present: true },
      { studentId: 2, present: true },
      { studentId: 3, present: true },
      { studentId: 4, present: true },
      { studentId: 5, present: false }, // Lejla odsutna danas
    ],
  },
  // Prije 2 dana
  {
    stepenId: 1,
    date: getDaysAgo(2),
    records: [
      { studentId: 1, present: true },
      { studentId: 2, present: true },
      { studentId: 3, present: false }, // Emir odsutan
      { studentId: 4, present: true },
      { studentId: 5, present: true },
    ],
  },
  // Prije 5 dana
  {
    stepenId: 1,
    date: getDaysAgo(5),
    records: [
      { studentId: 1, present: true },
      { studentId: 2, present: true },
      { studentId: 3, present: true },
      { studentId: 4, present: true },
      { studentId: 5, present: true },
    ],
  },
  // Prije 7 dana
  {
    stepenId: 1,
    date: getDaysAgo(7),
    records: [
      { studentId: 1, present: true },
      { studentId: 2, present: false }, // Aisha odsutna
      { studentId: 3, present: true },
      { studentId: 4, present: true },
      { studentId: 5, present: true },
    ],
  },
  // Prije 10 dana
  {
    stepenId: 1,
    date: getDaysAgo(10),
    records: [
      { studentId: 1, present: true },
      { studentId: 2, present: true },
      { studentId: 3, present: true },
      { studentId: 4, present: false }, // Amina odsutna
      { studentId: 5, present: true },
    ],
  },

  // ========== STEPEN 2 ==========
  // Danas
  {
    stepenId: 2,
    date: getDaysAgo(0),
    records: [
      { studentId: 6, present: true },
      { studentId: 7, present: true },
      { studentId: 8, present: false }, // Tarik odsutan
      { studentId: 9, present: true },
      { studentId: 10, present: true },
    ],
  },
  // Prije 2 dana
  {
    stepenId: 2,
    date: getDaysAgo(2),
    records: [
      { studentId: 6, present: true },
      { studentId: 7, present: true },
      { studentId: 8, present: true },
      { studentId: 9, present: true },
      { studentId: 10, present: false }, // Dina odsutna
    ],
  },
  // Prije 5 dana
  {
    stepenId: 2,
    date: getDaysAgo(5),
    records: [
      { studentId: 6, present: true },
      { studentId: 7, present: true },
      { studentId: 8, present: true },
      { studentId: 9, present: true },
      { studentId: 10, present: true },
    ],
  },
  // Prije 7 dana
  {
    stepenId: 2,
    date: getDaysAgo(7),
    records: [
      { studentId: 6, present: true },
      { studentId: 7, present: false }, // Sara odsutna
      { studentId: 8, present: true },
      { studentId: 9, present: true },
      { studentId: 10, present: true },
    ],
  },

  // ========== STEPEN 3 ==========
  // Danas
  {
    stepenId: 3,
    date: getDaysAgo(0),
    records: [
      { studentId: 11, present: true },
      { studentId: 12, present: true },
      { studentId: 13, present: true },
      { studentId: 14, present: false }, // Ajla odsutna
      { studentId: 15, present: true },
    ],
  },
  // Prije 2 dana
  {
    stepenId: 3,
    date: getDaysAgo(2),
    records: [
      { studentId: 11, present: true },
      { studentId: 12, present: true },
      { studentId: 13, present: false }, // Nejra odsutna
      { studentId: 14, present: true },
      { studentId: 15, present: true },
    ],
  },
  // Prije 5 dana
  {
    stepenId: 3,
    date: getDaysAgo(5),
    records: [
      { studentId: 11, present: true },
      { studentId: 12, present: true },
      { studentId: 13, present: true },
      { studentId: 14, present: true },
      { studentId: 15, present: true },
    ],
  },

  // ========== STEPEN 4 ==========
  // Danas
  {
    stepenId: 4,
    date: getDaysAgo(0),
    records: [
      { studentId: 16, present: true },
      { studentId: 17, present: true },
      { studentId: 18, present: true },
      { studentId: 19, present: false }, // Merjem odsutna
    ],
  },
  // Prije 2 dana
  {
    stepenId: 4,
    date: getDaysAgo(2),
    records: [
      { studentId: 16, present: true },
      { studentId: 17, present: true },
      { studentId: 18, present: true },
      { studentId: 19, present: true },
    ],
  },
  // Prije 5 dana
  {
    stepenId: 4,
    date: getDaysAgo(5),
    records: [
      { studentId: 16, present: true },
      { studentId: 17, present: false }, // Lamija odsutna
      { studentId: 18, present: true },
      { studentId: 19, present: true },
    ],
  },

  // ========== STEPEN 5 ==========
  // Danas
  {
    stepenId: 5,
    date: getDaysAgo(0),
    records: [
      { studentId: 20, present: true },
      { studentId: 21, present: true },
      { studentId: 22, present: true },
      { studentId: 23, present: true },
      { studentId: 24, present: true },
      { studentId: 25, present: false }, // Dženan odsutan
    ],
  },
  // Prije 2 dana
  {
    stepenId: 5,
    date: getDaysAgo(2),
    records: [
      { studentId: 20, present: true },
      { studentId: 21, present: true },
      { studentId: 22, present: false }, // Malik odsutan
      { studentId: 23, present: true },
      { studentId: 24, present: true },
      { studentId: 25, present: true },
    ],
  },
  // Prije 5 dana
  {
    stepenId: 5,
    date: getDaysAgo(5),
    records: [
      { studentId: 20, present: true },
      { studentId: 21, present: true },
      { studentId: 22, present: true },
      { studentId: 23, present: true },
      { studentId: 24, present: true },
      { studentId: 25, present: true },
    ],
  },
];

// Helper funkcije

/**
 * Dobija sve dane mekteba za određeni stepen
 */
export function getAttendanceDaysForStepen(stepenId: number): StepenAttendanceDay[] {
  return stepenAttendanceData
    .filter((day) => day.stepenId === stepenId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Sort po datumu, najnoviji prvo
}

/**
 * Dobija prisustvo za određeni stepen i datum
 */
export function getAttendanceForDate(
  stepenId: number,
  date: string
): StepenAttendanceDay | undefined {
  return stepenAttendanceData.find(
    (day) => day.stepenId === stepenId && day.date === date
  );
}

/**
 * Provjera da li postoji prisustvo za određeni datum i stepen
 */
export function hasAttendanceForDate(stepenId: number, date: string): boolean {
  return stepenAttendanceData.some(
    (day) => day.stepenId === stepenId && day.date === date
  );
}

/**
 * Dobija statistiku prisustva za određeni dan
 */
export function getAttendanceStats(stepenId: number, date: string) {
  const attendance = getAttendanceForDate(stepenId, date);
  if (!attendance) {
    return { total: 0, present: 0, absent: 0 };
  }

  const total = attendance.records.length;
  const present = attendance.records.filter((r) => r.present).length;
  const absent = total - present;

  return { total, present, absent };
}
