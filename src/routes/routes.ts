import type { FastifyInstance } from "fastify";
import { loginController } from "../controllers/auth/login.controller";
import { registerController } from "../controllers/auth/register.controller";
import { createShortUrlController } from "../controllers/url/createShortUrl.controller";
import { redirectController } from "../controllers/url/redirect.controller";
import { deleteUrlController } from "../controllers/url/deleteUrl.controller";

export async function shortenerRoutes(app: FastifyInstance) {
  app.post("/auth/register", registerController);
  app.post("/auth/login", loginController);
  app.post("/shortener", createShortUrlController);
  app.get("/:redirect", redirectController);
  app.delete("/:redirect", deleteUrlController);
}
