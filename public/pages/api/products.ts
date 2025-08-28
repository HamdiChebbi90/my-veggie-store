import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req: any, res: any) {
  if (req.method === "GET") {
    const products = await prisma.product.findMany();
    res.json(products);
  } else if (req.method === "POST") {
    const { name, image, price, quantity } = req.body;
    const product = await prisma.product.create({ data: { name, image, price: parseFloat(price), quantity: parseInt(quantity) } });
    res.json(product);
  }
}
