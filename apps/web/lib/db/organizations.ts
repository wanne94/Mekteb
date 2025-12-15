/**
 * Organization Database Queries
 */

import { prisma } from '../prisma';
import { createError } from '../utils/errors';
import type { Organization, OrganizationStatus, Prisma } from '../generated/prisma';

export interface CreateOrganizationInput {
  name: string;
  slug: string;
  city?: string;
  country?: string;
  address?: string;
  phone?: string;
  email?: string;
  logo?: string;
  website?: string;
  status?: OrganizationStatus;
  settings?: Record<string, unknown>;
}

export interface UpdateOrganizationInput {
  name?: string;
  slug?: string;
  city?: string;
  country?: string;
  address?: string;
  phone?: string;
  email?: string;
  logo?: string;
  website?: string;
  status?: OrganizationStatus;
  settings?: Record<string, unknown>;
}

/**
 * Dohvati sve organizacije
 */
export async function getAllOrganizations(): Promise<Organization[]> {
  return prisma.organization.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Dohvati organizaciju po ID-u
 */
export async function getOrganizationById(
  id: string
): Promise<Organization | null> {
  return prisma.organization.findUnique({
    where: { id },
  });
}

/**
 * Dohvati organizaciju po slug-u
 */
export async function getOrganizationBySlug(
  slug: string
): Promise<Organization | null> {
  return prisma.organization.findUnique({
    where: { slug },
  });
}

/**
 * Kreiraj novu organizaciju
 */
export async function createOrganization(
  data: CreateOrganizationInput
): Promise<Organization> {
  // Provjeri da li slug već postoji
  const existing = await getOrganizationBySlug(data.slug);
  if (existing) {
    throw createError.alreadyExists('Organizacija sa ovim slug-om');
  }

  return prisma.organization.create({
    data: {
      name: data.name,
      slug: data.slug,
      city: data.city,
      country: data.country,
      address: data.address,
      phone: data.phone,
      email: data.email,
      logo: data.logo,
      website: data.website,
      status: data.status || 'ACTIVE',
      settings: (data.settings || {}) as Prisma.InputJsonValue,
    },
  });
}

/**
 * Ažuriraj organizaciju
 */
export async function updateOrganization(
  id: string,
  data: UpdateOrganizationInput
): Promise<Organization> {
  // Provjeri da li organizacija postoji
  const existing = await getOrganizationById(id);
  if (!existing) {
    throw createError.notFound('Organizacija', id);
  }

  // Ako se mijenja slug, provjeri da li novi slug već postoji
  if (data.slug && data.slug !== existing.slug) {
    const slugExists = await getOrganizationBySlug(data.slug);
    if (slugExists) {
      throw createError.alreadyExists('Organizacija sa ovim slug-om');
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateData: any = { ...data };
  if (data.settings) {
    updateData.settings = data.settings as Prisma.InputJsonValue;
  }

  return prisma.organization.update({
    where: { id },
    data: updateData,
  });
}

/**
 * Obriši organizaciju
 */
export async function deleteOrganization(id: string): Promise<void> {
  const existing = await getOrganizationById(id);
  if (!existing) {
    throw createError.notFound('Organizacija', id);
  }

  await prisma.organization.delete({
    where: { id },
  });
}

/**
 * Dohvati članove organizacije
 */
export async function getOrganizationMembers(organizationId: string) {
  return prisma.organizationMembership.findMany({
    where: { organizationId },
    include: {
      user: true,
    },
    orderBy: { joinedAt: 'desc' },
  });
}
