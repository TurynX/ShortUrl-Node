import { prisma } from "../../lib/prisma";

export async function deleteUrlService(userId: string, redirect: string) {
  const url = await prisma.url.findUnique({
    where: {
      shortCode: redirect,
    },
  });

  if (!url) {
    throw new Error("URL not found");
  }

  if (url.userId !== userId) {
    throw new Error("You don't have permission to delete this URL");
  }

  await prisma.url.delete({
    where: {
      shortCode: redirect,
    },
  });
}
