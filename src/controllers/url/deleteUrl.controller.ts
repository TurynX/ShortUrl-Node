import type { FastifyReply, FastifyRequest } from "fastify";
import { deleteUrlService } from "../../services/url/deleteUrl.service";
import { deleteUrlSchema } from "../../utils/schema";

export async function deleteUrlController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { redirect } = request.params as { redirect: string };
  const parsed = deleteUrlSchema.safeParse(request.body);

  if (!parsed.success) {
    return reply.code(400).send({ message: "Invalid URL" });
  }

  const { userId } = parsed.data;

  await deleteUrlService(userId, redirect);

  return reply.code(200).send({ message: "Url deleted successfully" });
}
