// Mock podaci za učenike po stepenima
// Struktura: id, ime, prezime, imeOca, stepen, napredak (0-100%)

export interface Student {
  id: number;
  ime: string;
  prezime: string;
  imeOca: string;
  stepen: 1 | 2 | 3 | 4 | 5;
  napredak: number;
}

export const mockStudents: Student[] = [
  // I Stepen - Osnove (15 učenika)
  { id: 1, ime: "Ahmed", prezime: "Mahmutović", imeOca: "Mustafa", stepen: 1, napredak: 100 },
  { id: 2, ime: "Fatima", prezime: "Hodžić", imeOca: "Ibrahim", stepen: 1, napredak: 95 },
  { id: 3, ime: "Zejna", prezime: "Resulović", imeOca: "Mehmed", stepen: 1, napredak: 92 },
  { id: 4, ime: "Enes", prezime: "Smajić", imeOca: "Adnan", stepen: 1, napredak: 88 },
  { id: 5, ime: "Medina", prezime: "Avdić", imeOca: "Samir", stepen: 1, napredak: 85 },
  { id: 6, ime: "Hamza", prezime: "Halilović", imeOca: "Nihad", stepen: 1, napredak: 82 },
  { id: 7, ime: "Iman", prezime: "Kalesić", imeOca: "Šerif", stepen: 1, napredak: 78 },
  { id: 8, ime: "Lejla", prezime: "Nurković", imeOca: "Dževad", stepen: 1, napredak: 75 },
  { id: 9, ime: "Jasmina", prezime: "Bečirović", imeOca: "Armin", stepen: 1, napredak: 70 },
  { id: 10, ime: "Malik", prezime: "Džafić", imeOca: "Fuad", stepen: 1, napredak: 68 },
  { id: 11, ime: "Safija", prezime: "Mehanović", imeOca: "Esad", stepen: 1, napredak: 65 },
  { id: 12, ime: "Ilijas", prezime: "Čelić", imeOca: "Nusret", stepen: 1, napredak: 60 },
  { id: 13, ime: "Harun", prezime: "Softić", imeOca: "Muamer", stepen: 1, napredak: 58 },
  { id: 14, ime: "Selma", prezime: "Kurtović", imeOca: "Senad", stepen: 1, napredak: 55 },
  { id: 15, ime: "Emina", prezime: "Husić", imeOca: "Fahir", stepen: 1, napredak: 50 },

  // II Stepen - Sufara (15 učenika)
  { id: 16, ime: "Emir", prezime: "Softić", imeOca: "Hasan", stepen: 2, napredak: 85 },
  { id: 17, ime: "Aisha", prezime: "Begović", imeOca: "Omer", stepen: 2, napredak: 82 },
  { id: 18, ime: "Jusuf", prezime: "Dizdarević", imeOca: "Alija", stepen: 2, napredak: 78 },
  { id: 19, ime: "Hidaja", prezime: "Okić", imeOca: "Kemal", stepen: 2, napredak: 75 },
  { id: 20, ime: "Suad", prezime: "Čomić", imeOca: "Salih", stepen: 2, napredak: 72 },
  { id: 21, ime: "Amra", prezime: "Hadžić", imeOca: "Reuf", stepen: 2, napredak: 70 },
  { id: 22, ime: "Tarik", prezime: "Hebibović", imeOca: "Mirsad", stepen: 2, napredak: 68 },
  { id: 23, ime: "Nejra", prezime: "Kajtazović", imeOca: "Enver", stepen: 2, napredak: 65 },
  { id: 24, ime: "Adem", prezime: "Mujić", imeOca: "Asmir", stepen: 2, napredak: 62 },
  { id: 25, ime: "Elma", prezime: "Islamović", imeOca: "Jasmin", stepen: 2, napredak: 60 },
  { id: 26, ime: "Daris", prezime: "Salihović", imeOca: "Vahidin", stepen: 2, napredak: 58 },
  { id: 27, ime: "Nura", prezime: "Pašić", imeOca: "Haris", stepen: 2, napredak: 55 },
  { id: 28, ime: "Zijad", prezime: "Suljić", imeOca: "Elvir", stepen: 2, napredak: 52 },
  { id: 29, ime: "Melisa", prezime: "Kurić", imeOca: "Nedim", stepen: 2, napredak: 50 },
  { id: 30, ime: "Irfan", prezime: "Alić", imeOca: "Sead", stepen: 2, napredak: 48 },

  // III Stepen - Kur'an (15 učenika)
  { id: 31, ime: "Merjem", prezime: "Salihović", imeOca: "Esad", stepen: 3, napredak: 70 },
  { id: 32, ime: "Ibrahim", prezime: "Musić", imeOca: "Kemal", stepen: 3, napredak: 68 },
  { id: 33, ime: "Sumeja", prezime: "Čorbo", imeOca: "Nedžad", stepen: 3, napredak: 65 },
  { id: 34, ime: "Ismail", prezime: "Budimlić", imeOca: "Fikret", stepen: 3, napredak: 62 },
  { id: 35, ime: "Sanela", prezime: "Džananović", imeOca: "Suad", stepen: 3, napredak: 60 },
  { id: 36, ime: "Bilal", prezime: "Čengić", imeOca: "Rasim", stepen: 3, napredak: 58 },
  { id: 37, ime: "Amina", prezime: "Beganović", imeOca: "Nermin", stepen: 3, napredak: 55 },
  { id: 38, ime: "Rešad", prezime: "Mahmutović", imeOca: "Zajim", stepen: 3, napredak: 52 },
  { id: 39, ime: "Lamija", prezime: "Spahić", imeOca: "Dževad", stepen: 3, napredak: 50 },
  { id: 40, ime: "Emrah", prezime: "Junuzović", imeOca: "Mustafa", stepen: 3, napredak: 48 },
  { id: 41, ime: "Hana", prezime: "Ćatić", imeOca: "Aziz", stepen: 3, napredak: 45 },
  { id: 42, ime: "Adnan", prezime: "Softić", imeOca: "Ramo", stepen: 3, napredak: 42 },
  { id: 43, ime: "Esma", prezime: "Hodžić", imeOca: "Ismet", stepen: 3, napredak: 40 },
  { id: 44, ime: "Kenan", prezime: "Mulaosmanović", imeOca: "Halid", stepen: 3, napredak: 38 },
  { id: 45, ime: "Adisa", prezime: "Čamdžić", imeOca: "Emir", stepen: 3, napredak: 35 },

  // IV Stepen - Tedžvid (15 učenika)
  { id: 46, ime: "Muhammed", prezime: "Tulumović", imeOca: "Senad", stepen: 4, napredak: 55 },
  { id: 47, ime: "Hafsa", prezime: "Kadić", imeOca: "Jasmin", stepen: 4, napredak: 52 },
  { id: 48, ime: "Ali", prezime: "Dedić", imeOca: "Fahrudin", stepen: 4, napredak: 50 },
  { id: 49, ime: "Sabina", prezime: "Zaimović", imeOca: "Safet", stepen: 4, napredak: 48 },
  { id: 50, ime: "Hamid", prezime: "Imamović", imeOca: "Husein", stepen: 4, napredak: 45 },
  { id: 51, ime: "Ajla", prezime: "Džidić", imeOca: "Nermin", stepen: 4, napredak: 42 },
  { id: 52, ime: "Faruk", prezime: "Softić", imeOca: "Sulejman", stepen: 4, napredak: 40 },
  { id: 53, ime: "Merima", prezime: "Hasanović", imeOca: "Mehmed", stepen: 4, napredak: 38 },
  { id: 54, ime: "Seid", prezime: "Halilović", imeOca: "Hajrudin", stepen: 4, napredak: 35 },
  { id: 55, ime: "Senad", prezime: "Kahrimanović", imeOca: "Mirsad", stepen: 4, napredak: 32 },
  { id: 56, ime: "Arijana", prezime: "Čolaković", imeOca: "Adil", stepen: 4, napredak: 30 },
  { id: 57, ime: "Mensur", prezime: "Beširović", imeOca: "Enes", stepen: 4, napredak: 28 },
  { id: 58, ime: "Elvira", prezime: "Smajlović", imeOca: "Admir", stepen: 4, napredak: 25 },
  { id: 59, ime: "Haris", prezime: "Muminović", imeOca: "Hasan", stepen: 4, napredak: 22 },
  { id: 60, ime: "Samra", prezime: "Fazlić", imeOca: "Mujo", stepen: 4, napredak: 20 },

  // V Stepen - Hifz (15 učenika)
  { id: 61, ime: "Amina", prezime: "Šabanović", imeOca: "Ekrem", stepen: 5, napredak: 45 },
  { id: 62, ime: "Omar", prezime: "Imamović", imeOca: "Safet", stepen: 5, napredak: 42 },
  { id: 63, ime: "Khadija", prezime: "Pašić", imeOca: "Elvir", stepen: 5, napredak: 40 },
  { id: 64, ime: "Salih", prezime: "Alibašić", imeOca: "Refik", stepen: 5, napredak: 38 },
  { id: 65, ime: "Zehra", prezime: "Karić", imeOca: "Dženan", stepen: 5, napredak: 35 },
  { id: 66, ime: "Mahir", prezime: "Softić", imeOca: "Nusret", stepen: 5, napredak: 32 },
  { id: 67, ime: "Fatma", prezime: "Mulalić", imeOca: "Riza", stepen: 5, napredak: 30 },
  { id: 68, ime: "Jusuf", prezime: "Kadić", imeOca: "Ekrem", stepen: 5, napredak: 28 },
  { id: 69, ime: "Emina", prezime: "Izetbegović", imeOca: "Bakir", stepen: 5, napredak: 25 },
  { id: 70, ime: "Semir", prezime: "Softić", imeOca: "Hajrudin", stepen: 5, napredak: 22 },
  { id: 71, ime: "Naida", prezime: "Hasić", imeOca: "Fahrudin", stepen: 5, napredak: 20 },
  { id: 72, ime: "Dževad", prezime: "Selimović", imeOca: "Safet", stepen: 5, napredak: 18 },
  { id: 73, ime: "Lejla", prezime: "Buljubašić", imeOca: "Mirza", stepen: 5, napredak: 15 },
  { id: 74, ime: "Nermin", prezime: "Šišić", imeOca: "Sabahudin", stepen: 5, napredak: 12 },
  { id: 75, ime: "Samira", prezime: "Gutić", imeOca: "Mirsad", stepen: 5, napredak: 10 },
];

// Helper funkcija za dohvaćanje prvih 3 učenika po stepenu (za dashboard)
export const getStudentsByStepen = (stepen: 1 | 2 | 3 | 4 | 5): Student[] => {
  return mockStudents.filter((student) => student.stepen === stepen).slice(0, 3);
};

// Helper funkcija za dohvaćanje svih učenika po stepenu (za detaljne stranice)
export const getAllStudentsByStepen = (stepen: 1 | 2 | 3 | 4 | 5): Student[] => {
  return mockStudents.filter((student) => student.stepen === stepen);
};

// Nazivi stepena
export const stepenNames = {
  1: "I Stepen - Osnove",
  2: "II Stepen - Sufara",
  3: "III Stepen - Kur'an",
  4: "IV Stepen - Tedžvid",
  5: "V Stepen - Hifz",
};
