import { Prisma } from '@prisma/client';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const catagoryrelation = Prisma.validator<Prisma.catagoryDefaultArgs>()({
  include: {
    items: true,
  },
});
type catagoryOutput = Prisma.catagoryGetPayload<typeof catagoryrelation>;
export default catagoryOutput;
