// Demo podaci za korisnike (UserAccount)
// Realistični demo korisnici za prezentaciju sistema

import type { UserAccount } from '../../types';

export const userAccounts: UserAccount[] = [
  // ==================== ADMIN ====================
  {
    id: 'user_1',
    email: 'admin@demo.ba',
    password: 'Demo123!',
    first_name: 'Admin',
    last_name: 'Mekteb',
    phone: '+387 33 532 144',
    global_role: 'super_admin',
    status: 'active',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },

  // ==================== MODERATOR ====================
  // Moderator džemata - upravlja mektebom
  {
    id: 'user_20',
    email: 'moderator@demo.ba',
    password: 'Demo123!',
    first_name: 'Mustafa',
    last_name: 'Imamović',
    phone: '+387 61 100 200',
    global_role: 'user',
    status: 'active',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },

  // ==================== MUALIMI ====================
  // Hfz. Muhamed Hadžić - glavni mualim
  {
    id: 'user_2',
    email: 'mualim@demo.ba',
    password: 'Demo123!',
    first_name: 'Muhamed',
    last_name: 'Hadžić',
    phone: '+387 61 234 567',
    global_role: 'user',
    status: 'active',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Hfz. Amina Bašić - mualima za početne razrede
  {
    id: 'user_3',
    email: 'amina@demo.ba',
    password: 'Demo123!',
    first_name: 'Amina',
    last_name: 'Bašić',
    phone: '+387 61 345 678',
    global_role: 'user',
    status: 'active',
    created_at: '2024-01-16T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },

  // ==================== RODITELJI ====================
  // Emir Kovačević - otac Ahmeda i Lejle
  {
    id: 'user_4',
    email: 'emir@demo.ba',
    password: 'Demo123!',
    first_name: 'Emir',
    last_name: 'Kovačević',
    phone: '+387 61 111 222',
    global_role: 'user',
    status: 'active',
    created_at: '2024-02-01T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Fatima Hodžić - majka Selme
  {
    id: 'user_5',
    email: 'fatima@demo.ba',
    password: 'Demo123!',
    first_name: 'Fatima',
    last_name: 'Hodžić',
    phone: '+387 61 222 333',
    global_role: 'user',
    status: 'active',
    created_at: '2024-02-02T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Hasan Softić - otac Emira i Sare
  {
    id: 'user_6',
    email: 'hasan@demo.ba',
    password: 'Demo123!',
    first_name: 'Hasan',
    last_name: 'Softić',
    phone: '+387 61 333 444',
    global_role: 'user',
    status: 'active',
    created_at: '2024-02-03T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Adnan Begić - otac Nejre i Harisa
  {
    id: 'user_7',
    email: 'adnan@demo.ba',
    password: 'Demo123!',
    first_name: 'Adnan',
    last_name: 'Begić',
    phone: '+387 61 444 555',
    global_role: 'user',
    status: 'active',
    created_at: '2024-02-04T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Kemal Mujić - otac Lamije i Faruka
  {
    id: 'user_8',
    email: 'kemal@demo.ba',
    password: 'Demo123!',
    first_name: 'Kemal',
    last_name: 'Mujić',
    phone: '+387 61 555 666',
    global_role: 'user',
    status: 'active',
    created_at: '2024-02-05T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },

  // ==================== UČENICI (DJECA) ====================
  // Ahmed Kovačević - dijete Emira, II Stepen
  {
    id: 'user_9',
    email: 'ahmed.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Ahmed',
    last_name: 'Kovačević',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-01T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Lejla Kovačević - dijete Emira, I Stepen
  {
    id: 'user_10',
    email: 'lejla.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Lejla',
    last_name: 'Kovačević',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-01T10:30:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Selma Hodžić - dijete Fatime, III Stepen
  {
    id: 'user_11',
    email: 'selma.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Selma',
    last_name: 'Hodžić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-02T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Emir Softić - dijete Hasana, II Stepen
  {
    id: 'user_12',
    email: 'emir.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Emir',
    last_name: 'Softić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-03T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Sara Softić - dijete Hasana, I Stepen
  {
    id: 'user_13',
    email: 'sara.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Sara',
    last_name: 'Softić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-03T10:30:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Nejra Begić - dijete Adnana, III Stepen
  {
    id: 'user_14',
    email: 'nejra.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Nejra',
    last_name: 'Begić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-04T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Haris Begić - dijete Adnana, I Stepen
  {
    id: 'user_15',
    email: 'haris.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Haris',
    last_name: 'Begić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-04T10:30:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Lamija Mujić - dijete Kemala, IV Stepen
  {
    id: 'user_16',
    email: 'lamija.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Lamija',
    last_name: 'Mujić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-05T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Faruk Mujić - dijete Kemala, II Stepen
  {
    id: 'user_17',
    email: 'faruk.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Faruk',
    last_name: 'Mujić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-05T10:30:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Amina Čolić - dodatna učenica, I Stepen
  {
    id: 'user_18',
    email: 'amina.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Amina',
    last_name: 'Čolić',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-06T10:00:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
  // Dino Hasanović - dodatni učenik, II Stepen
  {
    id: 'user_19',
    email: 'dino.dijete@demo.ba',
    password: 'Demo123!',
    first_name: 'Dino',
    last_name: 'Hasanović',
    global_role: 'user',
    status: 'active',
    created_at: '2024-03-06T10:30:00Z',
    updated_at: '2024-10-26T15:00:00Z',
  },
];

// Helper funkcije
export const getUserById = (id: string): UserAccount | undefined => {
  return userAccounts.find(user => user.id === id);
};

export const getUserByEmail = (email: string): UserAccount | undefined => {
  return userAccounts.find(user => user.email === email);
};

export const getSuperAdmins = (): UserAccount[] => {
  return userAccounts.filter(user => user.global_role === 'super_admin');
};

export const authenticateUser = (email: string, password: string): UserAccount | null => {
  const user = getUserByEmail(email);
  if (user && user.password === password && user.status === 'active') {
    return user;
  }
  return null;
};
