import { Prisma } from '@prisma/client';

const itemOutputRelation = Prisma.validator<Prisma.itemsDefaultArgs>()({
  include: {
    catagory: true,
    PurchasedBy: true,
  },
});
export type itemsOutput = Prisma.itemsGetPayload<typeof itemOutputRelation>;
