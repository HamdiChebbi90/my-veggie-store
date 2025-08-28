import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";
import { compare } from "bcryptjs";

const prisma = new PrismaClient();

export default NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({ where: { email: credentials?.email } });
        if (!user) throw new Error("No user found");
        const isValid = await compare(credentials!.password!, user.password!);
        if (!isValid) throw new Error("Password incorrect");
        return user;
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
      async session({ session, token }) {
      // Ensure session.user and token.sub are not null before assigning
      if (session.user && token.sub) {
        // Cast session.user to a type that includes 'id'
        (session.user as any).id = token.sub;
      }
      return session;
    },
  },
});
