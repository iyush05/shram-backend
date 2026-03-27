/*
  Warnings:

  - You are about to drop the column `AccountNumber` on the `Worker` table. All the data in the column will be lost.
  - You are about to drop the column `EmergencyContact` on the `Worker` table. All the data in the column will be lost.
  - You are about to drop the column `UpiId` on the `Worker` table. All the data in the column will be lost.
  - Added the required column `accountNumber` to the `Worker` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emergencyContact` to the `Worker` table without a default value. This is not possible if the table is not empty.
  - Added the required column `upiId` to the `Worker` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Worker" DROP COLUMN "AccountNumber",
DROP COLUMN "EmergencyContact",
DROP COLUMN "UpiId",
ADD COLUMN     "accountNumber" TEXT NOT NULL,
ADD COLUMN     "emergencyContact" TEXT NOT NULL,
ADD COLUMN     "upiId" TEXT NOT NULL;
