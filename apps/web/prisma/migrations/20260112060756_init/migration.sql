/*
  Warnings:

  - You are about to drop the column `razred_id` on the `learning_materials` table. All the data in the column will be lost.
  - You are about to drop the column `subject_id` on the `learning_materials` table. All the data in the column will be lost.
  - You are about to drop the column `subject_id` on the `lessons` table. All the data in the column will be lost.
  - You are about to drop the `razred_subjects` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `subject_completions` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `subjects` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `lesson_id` to the `learning_materials` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stepen` to the `lessons` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "StudentStatus" AS ENUM ('ACTIVE', 'GRADUATED', 'INACTIVE');

-- CreateEnum
CREATE TYPE "QuestionType" AS ENUM ('MULTIPLE_CHOICE', 'TRUE_FALSE');

-- CreateEnum
CREATE TYPE "AttemptStatus" AS ENUM ('IN_PROGRESS', 'COMPLETED');

-- DropForeignKey
ALTER TABLE "learning_materials" DROP CONSTRAINT "learning_materials_subject_id_fkey";

-- DropForeignKey
ALTER TABLE "lessons" DROP CONSTRAINT "lessons_subject_id_fkey";

-- DropForeignKey
ALTER TABLE "razred_subjects" DROP CONSTRAINT "razred_subjects_razred_id_fkey";

-- DropForeignKey
ALTER TABLE "razred_subjects" DROP CONSTRAINT "razred_subjects_subject_id_fkey";

-- DropForeignKey
ALTER TABLE "subject_completions" DROP CONSTRAINT "subject_completions_class_id_fkey";

-- DropForeignKey
ALTER TABLE "subject_completions" DROP CONSTRAINT "subject_completions_mualim_id_fkey";

-- DropForeignKey
ALTER TABLE "subject_completions" DROP CONSTRAINT "subject_completions_student_id_fkey";

-- DropForeignKey
ALTER TABLE "subject_completions" DROP CONSTRAINT "subject_completions_subject_id_fkey";

-- DropIndex
DROP INDEX "learning_materials_subject_id_idx";

-- DropIndex
DROP INDEX "lessons_subject_id_idx";

-- AlterTable
ALTER TABLE "learning_materials" DROP COLUMN "razred_id",
DROP COLUMN "subject_id",
ADD COLUMN     "lesson_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "lessons" DROP COLUMN "subject_id",
ADD COLUMN     "stepen" SMALLINT NOT NULL;

-- AlterTable
ALTER TABLE "students" ADD COLUMN     "status" "StudentStatus" NOT NULL DEFAULT 'ACTIVE';

-- DropTable
DROP TABLE "razred_subjects";

-- DropTable
DROP TABLE "subject_completions";

-- DropTable
DROP TABLE "subjects";

-- DropEnum
DROP TYPE "Grade";

-- CreateTable
CREATE TABLE "lesson_completions" (
    "id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "lesson_id" TEXT NOT NULL,
    "completed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mualim_id" TEXT NOT NULL,
    "razred_id" TEXT,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lesson_completions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quizzes" (
    "id" TEXT NOT NULL,
    "organization_id" TEXT NOT NULL,
    "mualim_id" TEXT NOT NULL,
    "razred_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "time_per_question" INTEGER NOT NULL DEFAULT 30,
    "max_attempts" INTEGER NOT NULL DEFAULT 1,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quizzes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_questions" (
    "id" TEXT NOT NULL,
    "quiz_id" TEXT NOT NULL,
    "question_text" TEXT NOT NULL,
    "type" "QuestionType" NOT NULL DEFAULT 'MULTIPLE_CHOICE',
    "options" JSONB NOT NULL,
    "correct_answer" INTEGER NOT NULL,
    "points" INTEGER NOT NULL DEFAULT 1,
    "order_index" INTEGER NOT NULL,

    CONSTRAINT "quiz_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_attempts" (
    "id" TEXT NOT NULL,
    "quiz_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),
    "total_score" INTEGER NOT NULL DEFAULT 0,
    "max_score" INTEGER NOT NULL DEFAULT 0,
    "status" "AttemptStatus" NOT NULL DEFAULT 'IN_PROGRESS',

    CONSTRAINT "quiz_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_answers" (
    "id" TEXT NOT NULL,
    "attempt_id" TEXT NOT NULL,
    "question_id" TEXT NOT NULL,
    "selected_answer" INTEGER,
    "is_correct" BOOLEAN NOT NULL DEFAULT false,
    "points_earned" INTEGER NOT NULL DEFAULT 0,
    "answered_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quiz_answers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "holidays" (
    "id" TEXT NOT NULL,
    "organization_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "description" TEXT,
    "created_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "holidays_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stepen_completions" (
    "id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "stepen" SMALLINT NOT NULL,
    "completed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verified_by" TEXT NOT NULL,
    "mualim_name" TEXT NOT NULL,

    CONSTRAINT "stepen_completions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "alumni" (
    "id" TEXT NOT NULL,
    "organization_id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "parent_name" TEXT,
    "date_of_birth" DATE,
    "city" TEXT,
    "profile_image" TEXT,
    "enrolled_at" TIMESTAMP(3) NOT NULL,
    "graduated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_steps" JSONB NOT NULL,
    "quiz_results" JSONB,
    "badges" JSONB NOT NULL DEFAULT '[]',
    "notes" TEXT,
    "original_student_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "alumni_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "lesson_completions_student_id_idx" ON "lesson_completions"("student_id");

-- CreateIndex
CREATE INDEX "lesson_completions_lesson_id_idx" ON "lesson_completions"("lesson_id");

-- CreateIndex
CREATE UNIQUE INDEX "lesson_completions_student_id_lesson_id_key" ON "lesson_completions"("student_id", "lesson_id");

-- CreateIndex
CREATE INDEX "quizzes_organization_id_idx" ON "quizzes"("organization_id");

-- CreateIndex
CREATE INDEX "quizzes_razred_id_idx" ON "quizzes"("razred_id");

-- CreateIndex
CREATE INDEX "quiz_questions_quiz_id_idx" ON "quiz_questions"("quiz_id");

-- CreateIndex
CREATE INDEX "quiz_attempts_quiz_id_idx" ON "quiz_attempts"("quiz_id");

-- CreateIndex
CREATE INDEX "quiz_attempts_student_id_idx" ON "quiz_attempts"("student_id");

-- CreateIndex
CREATE UNIQUE INDEX "quiz_answers_attempt_id_question_id_key" ON "quiz_answers"("attempt_id", "question_id");

-- CreateIndex
CREATE INDEX "holidays_organization_id_idx" ON "holidays"("organization_id");

-- CreateIndex
CREATE INDEX "holidays_start_date_idx" ON "holidays"("start_date");

-- CreateIndex
CREATE INDEX "holidays_end_date_idx" ON "holidays"("end_date");

-- CreateIndex
CREATE INDEX "stepen_completions_student_id_idx" ON "stepen_completions"("student_id");

-- CreateIndex
CREATE UNIQUE INDEX "stepen_completions_student_id_stepen_key" ON "stepen_completions"("student_id", "stepen");

-- CreateIndex
CREATE INDEX "alumni_organization_id_idx" ON "alumni"("organization_id");

-- CreateIndex
CREATE INDEX "alumni_graduated_at_idx" ON "alumni"("graduated_at");

-- CreateIndex
CREATE INDEX "learning_materials_lesson_id_idx" ON "learning_materials"("lesson_id");

-- CreateIndex
CREATE INDEX "lessons_stepen_idx" ON "lessons"("stepen");

-- CreateIndex
CREATE INDEX "students_status_idx" ON "students"("status");

-- AddForeignKey
ALTER TABLE "lesson_completions" ADD CONSTRAINT "lesson_completions_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lesson_completions" ADD CONSTRAINT "lesson_completions_mualim_id_fkey" FOREIGN KEY ("mualim_id") REFERENCES "mualims"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lesson_completions" ADD CONSTRAINT "lesson_completions_razred_id_fkey" FOREIGN KEY ("razred_id") REFERENCES "razredi"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lesson_completions" ADD CONSTRAINT "lesson_completions_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_materials" ADD CONSTRAINT "learning_materials_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lessons"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quizzes" ADD CONSTRAINT "quizzes_mualim_id_fkey" FOREIGN KEY ("mualim_id") REFERENCES "mualims"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quizzes" ADD CONSTRAINT "quizzes_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quizzes" ADD CONSTRAINT "quizzes_razred_id_fkey" FOREIGN KEY ("razred_id") REFERENCES "razredi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_questions" ADD CONSTRAINT "quiz_questions_quiz_id_fkey" FOREIGN KEY ("quiz_id") REFERENCES "quizzes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "quiz_attempts_quiz_id_fkey" FOREIGN KEY ("quiz_id") REFERENCES "quizzes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "quiz_attempts_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_answers" ADD CONSTRAINT "quiz_answers_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "quiz_attempts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_answers" ADD CONSTRAINT "quiz_answers_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "quiz_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "holidays" ADD CONSTRAINT "holidays_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stepen_completions" ADD CONSTRAINT "stepen_completions_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alumni" ADD CONSTRAINT "alumni_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
