import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

export async function loginService(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    throw new Error("Invalid credentials2");
  }

  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  };
}
