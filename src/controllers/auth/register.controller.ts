import { FastifyRequest, FastifyReply } from "fastify";
import { authSchema } from "../../utils/schema";
import { registerService } from "../../services/auth/register.service";

export async function registerController(
  req: FastifyRequest,
  rep: FastifyReply,
) {
  const parsed = authSchema.safeParse(req.body);

  if (!parsed.success) {
    return rep.status(400).send({
      success: false,
      message: "Invalid request",
    });
  }

  const { email, password } = parsed.data;

  const user = await registerService(email, password);

  return rep.status(201).send({ success: true, data: user });
}
