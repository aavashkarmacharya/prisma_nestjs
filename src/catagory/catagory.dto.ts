import { Prisma } from '@prisma/client';

const catagoryrelation = Prisma.validator<Prisma.catagoryDefaultArgs>()({
  include: {
    items: true,
  },
});
type catagoryOutput = Prisma.catagoryGetPayload<typeof catagoryrelation>;
export default catagoryOutput;
