import { connectDB } from "@/lib/mongodb";
import notes from "@/models/noteModel";
import { NextResponse, NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB()
        const {id}=await params
        const noteDetails=await notes.findById(id)
        return NextResponse.json(noteDetails,{status:200})
    }
    catch(err){
        return NextResponse.json("something went wrong",{status:500})
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const { id } = await params;

        const noteDetails = await notes.findByIdAndDelete(id);

        if (!noteDetails) {
            return NextResponse.json(
                { message: "Note not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Note deleted successfully" },
            { status: 200 }
        );

    } catch (error) {
        console.error("DELETE ERROR:", error);

        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}
// export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
//     try {
//         await connectDB()
//         const {id}=await params
//         const noteDetails=await notes.findByIdAndUpdate(id)
//         return NextResponse.json(noteDetails,{status:200})
//     }
//     catch(err){
//         return NextResponse.json("something went wrong",{status:500})
//     }
// }



export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const { id } = await params;
        const body = await req.json();

        const { title, description, color } = body;

        if (!title?.trim() || !description?.trim() || !color) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        const updatedNote = await notes.findByIdAndUpdate(
            id,
            {
                title: title.trim(),
                description: description.trim(),
                color: color
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedNote) {
            return NextResponse.json(
                { message: "Note not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Note updated successfully",
                note: updatedNote
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("UPDATE NOTE ERROR:", error);

        return NextResponse.json(
            { message: "Failed to update note" },
            { status: 500 }
        );
    }
}
