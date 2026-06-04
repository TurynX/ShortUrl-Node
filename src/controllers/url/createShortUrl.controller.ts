import type { FastifyReply, FastifyRequest } from "fastify";
import { createShortUrlService } from "../../services/url/createShortUrl.service";
import { urlSchema } from "../../utils/schema";

export async function createShortUrlController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const parsed = urlSchema.safeParse(request.body);

  if (!parsed.success) {
    return reply.code(400).send({ message: "Invalid URL" });
  }

  const { userId, url } = parsed.data;

  const result = await createShortUrlService(userId, url);

  return reply.code(201).send({
    message: "Url shortened successfully",
    data: {
      originalUrl: result.originalUrl,
      shortUrl: result.shortCode,
      expiresAt: result.expiresAt,
    },
  });
}
