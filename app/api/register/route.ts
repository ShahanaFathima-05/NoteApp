import { connectDB } from "@/lib/mongodb";
import users from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextResponse, NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const { name, email, password } = await req.json();

        // Validate fields
        if (!name || !email || !password) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        // Check existing user
        const existUser = await users.findOne({ email });

        if (existUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        // Hash password
        const hashpass = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await users.create({
            name,
            email,
            password: hashpass
        });

        return NextResponse.json(
            {
                message: "Registration successful",
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email
                }
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("REGISTER API ERROR:", error);

        return NextResponse.json(
            { message: "Something went wrong during registration" },
            { status: 500 }
        );
    }
}