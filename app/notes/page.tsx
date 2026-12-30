"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

interface Note {
    _id: string;
    title: string;
    description: string;
    color: string;
    userMail: string;
    createdAt: string;
}

export default function Notes() {

    const { data: session, status } = useSession();
    const router = useRouter();

    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    // GET API - Fetch notes from MongoDB
    const fetchNotes = useCallback(async () => {

        try {
            const email = session?.user?.email;

            if (!email) {
                setNotes([]);
                return;
            }

            const response = await fetch(
                `/api/notes?userMail=${encodeURIComponent(email)}`,
                {
                    method: "GET",
                    cache: "no-store",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load notes");
            }

            setNotes(data);

        } catch (error) {

            console.error("Fetch notes error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load notes"
            );

        } finally {
            setLoading(false);
        }

    }, [session?.user?.email]);


    // Authentication and Fetch Notes
    useEffect(() => {

        if (status === "unauthenticated") {
            router.replace("/login");
            return;
        }

        if (status === "authenticated") {
            fetchNotes();
        }

    }, [status, fetchNotes, router]);


    // DELETE API - Delete Note
    const deleteNotes = async (id: string) => {

        try {

            setDeletingId(id);

            const response = await fetch(`/api/notes/${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete note");
            }

            toast.success("Note Deleted Successfully");

            // Update UI immediately
            setNotes((prevNotes) =>
                prevNotes.filter((note) => note._id !== id)
            );

        } catch (error) {

            console.error("Delete error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Unable to delete note"
            );

        } finally {
            setDeletingId(null);
        }

    };


    // Note Colors
    const noteColors: Record<string, string> = {
        yellow: "#FEF3C7",
        purple: "#EDE9FE",
        pink: "#FCE7F3",
        blue: "#DBEAFE",
        green: "#DCFCE7",
    };


    // Loading
    if (status === "loading" || loading) {

        return (
            <div className="min-h-screen flex items-center justify-center bg-purple-50">
                <p className="text-purple-700 font-medium">
                    Loading...
                </p>
            </div>
        );

    }

    if (!session) return null;


    return (

        <main className="min-h-screen bg-[#f8f7fc]">

            {/* NAVBAR */}
            <nav className="bg-white border-b border-gray-100">

                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                    <Link href="/notes" className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center text-white text-2xl">
                            📝
                        </div>

                        <span className="text-2xl font-bold text-gray-800">
                            Note<span className="text-purple-600">Space</span>
                        </span>

                    </Link>

                    <div className="flex items-center gap-4">

                        <div className="hidden sm:block text-right">

                            <p className="font-semibold text-gray-800 text-sm">
                                {session.user?.name || "User"}
                            </p>

                            <p className="text-xs text-gray-400">
                                Personal Workspace
                            </p>

                        </div>

                        <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg">
                            {session.user?.name?.charAt(0) || "U"}
                        </div>

                        <button
                            onClick={() => signOut({ callbackUrl: "/login" })}
                            className="border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition"
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </nav>


            {/* MAIN CONTENT */}
            <div className="max-w-7xl mx-auto px-6 py-10">


                {/* WELCOME SECTION */}
                <section className="bg-gradient-to-r from-purple-700 to-indigo-600 rounded-3xl p-8 md:p-12 text-white mb-10 relative overflow-hidden">

                    <div className="relative z-10 max-w-xl">

                        <p className="text-purple-200 font-medium mb-3">
                            YOUR PERSONAL WORKSPACE
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold mb-4">
                            Hello, {session.user?.name || "User"}! 👋
                        </h1>

                        <p className="text-purple-100 leading-relaxed mb-7">
                            Capture your ideas, organize your thoughts
                            and keep everything important in one place.
                        </p>

                        <Link
                            href="/notes/add"
                            className="inline-flex items-center gap-2 bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition shadow-lg"
                        >
                            <span className="text-xl">+</span>
                            Create New Note
                        </Link>

                    </div>

                    <div className="absolute right-10 bottom-[-35px] text-[180px] opacity-10 hidden md:block">
                        📝
                    </div>

                </section>


                {/* NOTES HEADING */}
                <section className="flex justify-between items-center mb-7">

                    <div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            My Notes
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            You have {notes.length} saved notes.
                        </p>

                    </div>

                </section>


                {/* NOTES CARDS */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {notes.map((note) => (

                        <div
                            key={note._id}
                            style={{
                                backgroundColor: noteColors[note.color] || "#FEF3C7"
                            }}
                            className="min-h-64 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300 flex flex-col justify-between"
                        >

                            <div>

                                <div className="flex justify-between items-start mb-4">

                                    <h3 className="text-xl font-bold text-gray-800 break-words">
                                        {note.title}
                                    </h3>


                                    <div className="flex items-center gap-2">

                                        {/* EDIT BUTTON */}
                                        <Link
                                            href={`/notes/${note._id}`}
                                            title="Edit Note"
                                            className="text-blue-600 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-lg transition"
                                        >

                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M12 20h9" />
                                                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                                            </svg>

                                        </Link>


                                        {/* DELETE BUTTON */}
                                        <button
                                            onClick={() => deleteNotes(note._id)}
                                            disabled={deletingId === note._id}
                                            title="Delete Note"
                                            className="text-red-500 hover:text-red-700 hover:bg-red-100 p-2 rounded-lg transition disabled:opacity-50"
                                        >

                                            {deletingId === note._id ? (

                                                <span className="text-xs">
                                                    ...
                                                </span>

                                            ) : (

                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M3 6h18" />
                                                    <path d="M8 6V4h8v2" />
                                                    <path d="M19 6l-1 14H6L5 6" />
                                                    <path d="M10 11v6" />
                                                    <path d="M14 11v6" />
                                                </svg>

                                            )}

                                        </button>

                                    </div>

                                </div>


                                <p className="text-gray-700 text-sm font-medium mb-2">
                                    Description:
                                </p>

                                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap break-words">
                                    {note.description}
                                </p>

                            </div>


                            <div className="border-t border-black/10 mt-6 pt-4">

                                <p className="text-xs text-gray-600">
                                    📅 {new Date(note.createdAt).toLocaleDateString("en-GB")}
                                </p>

                            </div>

                        </div>

                    ))}


                    {/* EMPTY MESSAGE */}
                    {notes.length === 0 && (

                        <div className="col-span-full text-center py-10">

                            <p className="text-gray-500">
                                No notes found. Create your first note!
                            </p>

                        </div>

                    )}


                    {/* ADD NOTE CARD */}
                    <Link
                        href="/notes/add"
                        className="group min-h-64 bg-white border-2 border-dashed border-purple-200 hover:border-purple-500 rounded-2xl flex flex-col items-center justify-center p-8 transition duration-300 hover:shadow-lg"
                    >

                        <div className="w-16 h-16 rounded-2xl bg-purple-100 group-hover:bg-purple-600 flex items-center justify-center text-purple-600 group-hover:text-white text-3xl transition duration-300">
                            +
                        </div>

                        <h3 className="font-bold text-gray-800 mt-5 text-lg">
                            Create a Note
                        </h3>

                        <p className="text-gray-400 text-sm mt-2 text-center">
                            Click here to write down your ideas.
                        </p>

                    </Link>

                </section>


                {/* FOOTER */}
                <footer className="text-center mt-16 py-6 border-t border-gray-200">

                    <p className="text-sm text-gray-400">
                        Made with 💜 for your thoughts.
                    </p>

                </footer>

            </div>

        </main>

    );

}