/*
  Warnings:

  - A unique constraint covering the columns `[itemName]` on the table `items` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `itemName` to the `items` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
CREATE SEQUENCE items_itemid_seq;
ALTER TABLE "items" ADD COLUMN     "itemName" TEXT NOT NULL,
ALTER COLUMN "Itemid" SET DEFAULT nextval('items_itemid_seq');
ALTER SEQUENCE items_itemid_seq OWNED BY "items"."Itemid";

-- CreateIndex
CREATE UNIQUE INDEX "items_itemName_key" ON "items"("itemName");
