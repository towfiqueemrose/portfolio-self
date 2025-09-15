/*
  Warnings:

  - You are about to drop the `resume` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "project" ADD COLUMN     "longDescExtra" TEXT,
ADD COLUMN     "stack" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- DropTable
DROP TABLE "resume";
