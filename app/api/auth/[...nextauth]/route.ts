import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/lib/mongodb";
import users from "@/models/userModel";
import bcrypt from "bcryptjs";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",

            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },

            async authorize(credentials) {
                try {
                    if (!credentials?.email || !credentials?.password) {
                        return null;
                    }

                    await connectDB();

                    const user = await users.findOne({
                        email: credentials.email
                    });

                    if (!user) {
                        return null;
                    }

                    const isMatch = await bcrypt.compare(
                        credentials.password,
                        user.password
                    );

                    if (!isMatch) {
                        return null;
                    }

                    return {
                        id: user._id.toString(),
                        name: user.name,
                        email: user.email
                    };

                } catch (error) {
                    console.error("NEXTAUTH AUTHORIZE ERROR:", error);
                    throw error;
                }
            }
        })
    ],

    pages: {
        signIn: "/login"
    },

    session: {
        strategy: "jwt"
    },

    secret: process.env.NEXTAUTH_SECRET
});

export { handler as GET, handler as POST };