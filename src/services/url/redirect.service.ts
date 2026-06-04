import { prisma } from "../../lib/prisma";

export async function redirectService(
  shortCode: string,
  device: string,
  browser: string,
  ip: string,
) {
  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!url) {
    throw new Error("URL not found");
  }

  await prisma.click.create({
    data: {
      urlId: url.id,
      ip,
      device,
      browser,
    },
  });

  return url.originalUrl;
}
