/*
  Warnings:

  - You are about to drop the column `oblast_naziv` on the `subject_completions` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "MaterialType" AS ENUM ('IMAGE', 'PDF', 'TEXT', 'LINK');

-- CreateEnum
CREATE TYPE "OdsustvoStatus" AS ENUM ('NAJAVLJENO', 'EVIDENTIRANO');

-- AlterTable
ALTER TABLE "subject_completions" DROP COLUMN "oblast_naziv";

-- CreateTable
CREATE TABLE "razred_subjects" (
    "razred_id" TEXT NOT NULL,
    "subject_id" TEXT NOT NULL,
    "added_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "razred_subjects_pkey" PRIMARY KEY ("razred_id","subject_id")
);

-- CreateTable
CREATE TABLE "learning_materials" (
    "id" TEXT NOT NULL,
    "organization_id" TEXT NOT NULL,
    "razred_id" TEXT,
    "subject_id" TEXT NOT NULL,
    "type" "MaterialType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "content" TEXT,
    "file_url" TEXT,
    "thumbnail_url" TEXT,
    "uploaded_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "learning_materials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "odsustva" (
    "id" TEXT NOT NULL,
    "organization_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "parent_id" TEXT NOT NULL,
    "datum" DATE NOT NULL,
    "razlog" TEXT,
    "status" "OdsustvoStatus" NOT NULL DEFAULT 'NAJAVLJENO',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "odsustva_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "learning_materials_organization_id_idx" ON "learning_materials"("organization_id");

-- CreateIndex
CREATE INDEX "learning_materials_subject_id_idx" ON "learning_materials"("subject_id");

-- CreateIndex
CREATE INDEX "odsustva_organization_id_idx" ON "odsustva"("organization_id");

-- CreateIndex
CREATE INDEX "odsustva_student_id_idx" ON "odsustva"("student_id");

-- CreateIndex
CREATE INDEX "odsustva_datum_idx" ON "odsustva"("datum");

-- CreateIndex
CREATE UNIQUE INDEX "odsustva_student_id_datum_key" ON "odsustva"("student_id", "datum");

-- AddForeignKey
ALTER TABLE "razred_subjects" ADD CONSTRAINT "razred_subjects_razred_id_fkey" FOREIGN KEY ("razred_id") REFERENCES "razredi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "razred_subjects" ADD CONSTRAINT "razred_subjects_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_materials" ADD CONSTRAINT "learning_materials_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_materials" ADD CONSTRAINT "learning_materials_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "odsustva" ADD CONSTRAINT "odsustva_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "odsustva" ADD CONSTRAINT "odsustva_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "odsustva" ADD CONSTRAINT "odsustva_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "parents"("id") ON DELETE CASCADE ON UPDATE CASCADE;
