import nodemailer from "nodemailer";

export default async function handler(req: any, res: any) {
  if (req.method === "POST") {
    const { userEmail, products } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_PASSWORD,
      },
    });

    const items = products.map((p: any) => `${p.name} x${p.quantity}`).join("\n");

    await transporter.sendMail({
      from: userEmail,
      to: process.env.ADMIN_EMAIL,
      subject: "New Order",
      text: `New order from ${userEmail}:\n${items}`,
    });

    res.json({ success: true });
  }
}
