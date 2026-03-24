-- CreateEnum
CREATE TYPE "gender" AS ENUM ('male', 'female', 'preferNotToSay');

-- CreateTable
CREATE TABLE "user" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" "gender" NOT NULL DEFAULT 'preferNotToSay',
    "UpdatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "items" (
    "Itemid" INTEGER NOT NULL,
    "itemQuantity" INTEGER NOT NULL,
    "itemDiscription" TEXT NOT NULL,
    "PurchasedById" INTEGER NOT NULL,

    CONSTRAINT "items_pkey" PRIMARY KEY ("Itemid")
);

-- CreateTable
CREATE TABLE "catagory" (
    "id" SERIAL NOT NULL,
    "catagoryList" TEXT NOT NULL,

    CONSTRAINT "catagory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_catagoryToitems" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_catagoryToitems_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE INDEX "_catagoryToitems_B_index" ON "_catagoryToitems"("B");

-- AddForeignKey
ALTER TABLE "items" ADD CONSTRAINT "items_PurchasedById_fkey" FOREIGN KEY ("PurchasedById") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_catagoryToitems" ADD CONSTRAINT "_catagoryToitems_A_fkey" FOREIGN KEY ("A") REFERENCES "catagory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_catagoryToitems" ADD CONSTRAINT "_catagoryToitems_B_fkey" FOREIGN KEY ("B") REFERENCES "items"("Itemid") ON DELETE CASCADE ON UPDATE CASCADE;
