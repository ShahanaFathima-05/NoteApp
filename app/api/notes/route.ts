import { connectDB } from "@/lib/mongodb";
import { NextResponse, NextRequest } from "next/server";
import notes from "@/models/noteModel";


// export async function POST(req: NextRequest) {
//     try {
//         await connectDB()
//         const body = await req.json()
//         const newNote = await notes.create(body)
//         return NextResponse.json(newNote, { status: 201 })
//     }
//     catch (err) {
//         return NextResponse.json("Something Went Wrong", { status: 500 })
//     }
// }


// export async function GET() {
//     try{
//         await connectDB()
//         const noteList=await notes.find()
//         return NextResponse.json(noteList,{status:201})
//     }
//     catch(err){
//         return NextResponse.json("Something went wrong")
//     }
// }


// POST - Save note
export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();

        const newNote = await notes.create(body);

        return NextResponse.json(
            { message: "Note saved successfully", note: newNote },
            { status: 201 }
        );

    } catch (error) {
        console.error("POST NOTES ERROR:", error);

        return NextResponse.json(
            { message: "Failed to save note" },
            { status: 500 }
        );
    }
}


export async function GET(req: NextRequest) {
    try {
        console.log("GET API called");

        await connectDB();
        console.log("MongoDB connected");

        const { searchParams } = new URL(req.url);
        const userMail = searchParams.get("userMail");

        console.log("User email:", userMail);

        if (!userMail) {
            return NextResponse.json(
                { message: "User email is required" },
                { status: 400 }
            );
        }

        const noteList = await notes.find({ userMail });

        console.log("Notes fetched:", noteList.length);

        return NextResponse.json(noteList, { status: 200 });

    } catch (error) {
        console.error("GET NOTES ERROR:", error);

        return NextResponse.json(
            {
                message: "Failed to fetch notes",
                error: error instanceof Error ? error.message : "Unknown error"
            },
            { status: 500 }
        );
    }
}



// export async function DELETE(
//     req: Request,
//     { params }: { params: Promise<{ id: string }> }
// ) {
//     try {
//         await connectDB();

//         const { id } = await params;

//         const deletedNote = await notes.findByIdAndDelete(id);

//         if (!deletedNote) {
//             return NextResponse.json(
//                 { message: "Note not found" },
//                 { status: 404 }
//             );
//         }

//         return NextResponse.json(
//             { message: "Note deleted successfully" },
//             { status: 200 }
//         );

//     } catch (error) {
//         console.error("DELETE ERROR:", error);

//         return NextResponse.json(
//             { message: "Failed to delete note" },
//             { status: 500 }
//         );
//     }
// }