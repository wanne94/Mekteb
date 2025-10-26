// Organization (Mekteb/Tenant) types

export interface Organization {
  id: string;
  name: string;
  slug: string;
  city?: string;
  country?: string;
  address?: string;
  phone?: string;
  email?: string;
  logo?: string;
  website?: string;
  status: "active" | "suspended" | "inactive";
  settings: {
    language: string;
    timezone: string;
    academic_year_start?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface UserAccount {
  id: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  avatar_url?: string;
  global_role: "super_admin" | "user";
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
}

export type OrganizationRole = "moderator" | "mualim" | "parent" | "student";

export interface OrganizationMembership {
  id: string;
  user_id: string;
  organization_id: string;
  role: OrganizationRole;
  status: "active" | "suspended";
  joined_at: string;
  metadata?: {
    // Za mualima
    stepenIds?: number[];

    // Za roditelja
    childrenIds?: string[];

    // Za studenta
    parentId?: string;
    stepen?: 1 | 2 | 3 | 4 | 5;
    dateOfBirth?: string;
    progress?: {
      akida: number;
      fikh: number;
      ahlak: number;
      sira: number;
      kuran: number;
    };
    badges?: string[];
  };
}

export interface TenantContext {
  organization_id: string;
  organization_slug: string;
  organization_name: string;
  user_id: string;
  user_role: OrganizationRole;
  membership_id: string;
}
