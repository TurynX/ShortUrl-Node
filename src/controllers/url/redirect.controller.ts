import type { FastifyReply, FastifyRequest } from "fastify";
import { redirectService } from "../../services/url/redirect.service";

export async function redirectController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { redirect } = request.params as { redirect: string };
  console.log(redirect);

  if (!redirect) {
    return reply
      .code(400)
      .send({ message: "The url to redirect should not be empty" });
  }
  const userAgent = request.headers["user-agent"] ?? "";
  const device = /mobile/i.test(userAgent) ? "Mobile" : "Desktop";
  const browser = /chrome/i.test(userAgent)
    ? "Chrome"
    : /firefox/i.test(userAgent)
      ? "Firefox"
      : /safari/i.test(userAgent)
        ? "Safari"
        : /edge/i.test(userAgent)
          ? "Edge"
          : "Unknown";
  const ip = request.ip;
  console.log(ip, device, browser);

  const url = await redirectService(redirect, device, browser, ip);

  return reply.redirect(url);
}
