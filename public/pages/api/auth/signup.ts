import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

export default async function handler(req: any, res: any) {
  if (req.method === "POST") {
    const { name, email, password } = req.body;
    const hashed = await hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, password: hashed } });
    res.json(user);
  }
}
