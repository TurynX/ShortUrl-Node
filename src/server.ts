import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import cors from "@fastify/cors";
import { shortenerRoutes } from "./routes/routes";

const app = Fastify();

app.register(cors);
app.register(rateLimit, { max: 100, timeWindow: "1 minute" });
app.register(shortenerRoutes);

app.listen({ port: 3000 }, () => {
  console.log("Server running on http://localhost:3000");
});
