import { prisma } from "../../lib/prisma";
import { generateAlias } from "../../utils/generateAlias";

export async function createShortUrlService(
  userId: string,
  originalUrl: string,
) {
  const shortCode = generateAlias();

  const createdUrl = await prisma.url.create({
    data: {
      userId,
      originalUrl,
      shortCode,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    originalUrl: createdUrl.originalUrl,
    shortCode: createdUrl.shortCode,
    expiresAt: createdUrl.expiresAt,
  };
}
