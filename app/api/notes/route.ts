
import { connectDB } from "@/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";
import notes from "@/models/noteModel";

// POST - Save Note
export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();
        const newNote = await notes.create(body);

        return NextResponse.json(
            {
                message: "Note saved successfully",
                note: newNote
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("POST ERROR:", error);

        return NextResponse.json(
            { message: "Failed to save note" },
            { status: 500 }
        );
    }
}

// GET - Fetch Notes
export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const userMail = searchParams.get("userMail");

        if (!userMail) {
            return NextResponse.json(
                { message: "User email is required" },
                { status: 400 }
            );
        }

        const noteList = await notes.find({ userMail });

        return NextResponse.json(noteList, { status: 200 });

    } catch (error) {
        console.error("GET ERROR:", error);

        return NextResponse.json(
            { message: "Failed to fetch notes" },
            { status: 500 }
        );
    }
}
