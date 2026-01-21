/**
 * Zod Validation Schemas
 *
 * Shared validation schemas for API endpoints
 * Used by both web and mobile applications
 */

import { z } from 'zod';

/**
 * Organization Schemas
 */
export const createOrganizationSchema = z.object({
  name: z.string().min(3, 'Naziv mora imati najmanje 3 karaktera'),
  slug: z
    .string()
    .min(3)
    .regex(
      /^[a-z0-9-]+$/,
      'Slug može sadržavati samo mala slova, brojeve i crtice'
    ),
  city: z.string().optional(),
  country: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email('Nevažeća email adresa').optional(),
  logo: z.string().url('Nevažeća URL adresa').optional(),
  website: z.string().url('Nevažeća URL adresa').optional(),
  status: z.enum(['ACTIVE', 'SUSPENDED', 'INACTIVE']).optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
});

export const updateOrganizationSchema = createOrganizationSchema.partial();

/**
 * Student Schemas
 */
export const createStudentSchema = z.object({
  organizationId: z.string().uuid(),
  userId: z.string().uuid(),
  membershipId: z.string().uuid(),
  firstName: z.string().min(2, 'Ime mora imati najmanje 2 karaktera'),
  lastName: z.string().min(2, 'Prezime mora imati najmanje 2 karaktera'),
  parentName: z.string().optional(),
  dateOfBirth: z
    .string()
    .datetime()
    .or(z.date())
    .optional(),
  city: z.string().optional(),
  phone: z.string().optional(),
  profileImage: z.string().url().optional(),
  stepen: z.number().int().min(1).max(5),
  mualimId: z.string().uuid().optional(),
  parentId: z.string().uuid().optional(),
  progress: z.record(z.string(), z.unknown()),
  badges: z.array(z.unknown()).optional(),
  notes: z.string().optional(),
});

export const updateStudentSchema = createStudentSchema.partial().omit({
  organizationId: true,
  userId: true,
  membershipId: true,
});

export const updateStudentProgressSchema = z.record(z.string(), z.unknown());

/**
 * Mualim Schemas
 */
export const createMualimSchema = z.object({
  organizationId: z.string().uuid(),
  userId: z.string().uuid(),
  membershipId: z.string().uuid(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  profileImage: z.string().url().optional(),
});

export const updateMualimSchema = createMualimSchema.partial().omit({
  organizationId: true,
  userId: true,
  membershipId: true,
});

/**
 * Parent Schemas
 */
export const createParentSchema = z.object({
  organizationId: z.string().uuid(),
  userId: z.string().uuid(),
  membershipId: z.string().uuid(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  profileImage: z.string().url().optional(),
});

export const updateParentSchema = createParentSchema.partial().omit({
  organizationId: true,
  userId: true,
  membershipId: true,
});

/**
 * Razred Schemas
 */
export const createRazredSchema = z.object({
  organizationId: z.string().uuid(),
  naziv: z.string().min(2),
  stepen: z.number().int().min(1).max(5),
  mualimId: z.string().uuid(),
});

export const updateRazredSchema = createRazredSchema.partial().omit({
  organizationId: true,
});

/**
 * Subject Schemas
 */
export const createSubjectSchema = z.object({
  name: z.string().min(2),
  icon: z.string().optional(),
  description: z.string().optional(),
});

/**
 * Subject Completion Schemas
 */
export const createSubjectCompletionSchema = z.object({
  studentId: z.string().uuid(),
  subjectId: z.string().uuid(),
  stepen: z.number().int().min(1).max(5),
  completedAt: z
    .string()
    .datetime()
    .or(z.date()),
  mualimId: z.string().uuid(),
  grade: z.enum(['ODLICAN', 'VRLO_DOBAR', 'DOBAR', 'DOVOLJAN']),
  finalScore: z.number().int().min(0).max(100),
  certificateIssued: z.boolean().optional(),
  notes: z.string().optional(),
  classId: z.string().uuid(),
});

/**
 * Message Schemas
 */
export const createMessageSchema = z.object({
  organizationId: z.string().uuid(),
  fromUserId: z.string().uuid(),
  toUserId: z.string().uuid(),
  title: z.string().min(1, 'Naslov je obavezan'),
  content: z.string().min(1, 'Sadržaj je obavezan'),
});

/**
 * Student Note Schemas
 */
export const createStudentNoteSchema = z.object({
  organizationId: z.string().uuid(),
  studentId: z.string().uuid(),
  mualimId: z.string().uuid(),
  category: z.enum(['BEHAVIOR', 'PROGRESS', 'GENERAL']),
  content: z.string().min(1, 'Sadržaj je obavezan'),
  isPrivate: z.boolean().optional(),
});

/**
 * Helper function for validation
 */
export function validateSchema<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: string[] } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    errors: result.error.issues.map(
      (err) => `${err.path.join('.')}: ${err.message}`
    ),
  };
}

// Type exports for convenience
export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type CreateMualimInput = z.infer<typeof createMualimSchema>;
export type UpdateMualimInput = z.infer<typeof updateMualimSchema>;
export type CreateParentInput = z.infer<typeof createParentSchema>;
export type UpdateParentInput = z.infer<typeof updateParentSchema>;
export type CreateRazredInput = z.infer<typeof createRazredSchema>;
export type UpdateRazredInput = z.infer<typeof updateRazredSchema>;
export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type CreateMessageInput = z.infer<typeof createMessageSchema>;
export type CreateStudentNoteInput = z.infer<typeof createStudentNoteSchema>;
