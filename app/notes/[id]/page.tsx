
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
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

const noteColors: Record<string, string> = {
    yellow: "#FEF3C7",
    purple: "#EDE9FE",
    pink: "#FCE7F3",
    blue: "#DBEAFE",
    green: "#DCFCE7",
};

const colorOptions = [
    { name: "yellow", color: "#FEF3C7" },
    { name: "purple", color: "#EDE9FE" },
    { name: "pink", color: "#FCE7F3" },
    { name: "blue", color: "#DBEAFE" },
    { name: "green", color: "#DCFCE7" },
];

// Main Note Details Component
function NoteDetailsContent() {

    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const { data: session, status } = useSession();

    const [note, setNote] = useState<Note | null>(null);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("yellow");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // GET API - Fetch single note
    useEffect(() => {

        if (status === "loading") return;

        if (status === "unauthenticated") {
            router.replace("/login");
            setLoading(false);
            return;
        }

        if (status !== "authenticated") return;

        const fetchNote = async () => {
            try {
                setLoading(true);

                const response = await fetch(`/api/notes/${id}`, {
                    method: "GET",
                    cache: "no-store",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load note");
                }

                setNote(data);
                setTitle(data.title);
                setDescription(data.description);
                setColor(data.color);

            } catch (error) {
                console.error("Fetch note error:", error);

                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load note"
                );

                setNote(null);

            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchNote();
        }

    }, [id, status, router]);

    // PUT API - Update note
    const handleUpdate = async () => {

        if (!title.trim() || !description.trim()) {
            toast.error("Please fill all fields");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(`/api/notes/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    color: color,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update note");
            }

            setNote(data.note);
            setIsEditing(false);

            toast.success("Note updated successfully!");

        } catch (error) {
            console.error("Update note error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update note"
            );

        } finally {
            setSaving(false);
        }
    };

    // Cancel editing
    const handleCancel = () => {
        if (note) {
            setTitle(note.title);
            setDescription(note.description);
            setColor(note.color);
        }

        setIsEditing(false);
    };

    // Loading UI
    if (status === "loading" || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-purple-50">
                <p className="text-purple-700 font-medium text-lg">
                    Loading note...
                </p>
            </div>
        );
    }

    if (!session) return null;

    // Note not found UI
    if (!note) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-purple-50 px-6">

                <div className="text-6xl mb-5">📝</div>

                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Note Not Found
                </h2>

                <p className="text-gray-500 mb-6 text-center">
                    This note may have been deleted or does not exist.
                </p>

                <Link
                    href="/notes"
                    className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition"
                >
                    Back to My Notes
                </Link>

            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#f8f7fc]">

            {/* NAVBAR */}
            <nav className="bg-white border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">

                    <Link href="/notes" className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center text-white text-2xl">
                            📝
                        </div>

                        <span className="text-2xl font-bold text-gray-800">
                            Note<span className="text-purple-600">Space</span>
                        </span>
                    </Link>

                    <Link
                        href="/notes"
                        className="text-sm font-medium text-gray-600 hover:text-purple-700 transition"
                    >
                        ← Back to Notes
                    </Link>

                </div>
            </nav>

            {/* MAIN CONTENT */}
            <div className="max-w-3xl mx-auto px-6 py-12">

                <div className="mb-8">
                    <p className="text-purple-600 text-sm font-semibold tracking-wider mb-2">
                        YOUR PERSONAL WORKSPACE
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800">
                        {isEditing ? "Edit Your Note" : "Note Details"}
                    </h1>

                    <p className="text-gray-500 mt-2">
                        {isEditing
                            ? "Make changes to your note."
                            : "View and manage your saved thoughts."}
                    </p>
                </div>

                {/* NOTE CARD */}
                <div
                    className="rounded-3xl shadow-sm border border-black/5 p-8 md:p-10"
                    style={{
                        backgroundColor: noteColors[color] || "#FEF3C7",
                    }}
                >

                    {isEditing ? (

                        /* EDIT FORM */
                        <div className="space-y-6">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Note Title
                                </label>

                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Enter note title"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/80 text-gray-800 outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description
                                </label>

                                <textarea
                                    rows={7}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Write your thoughts..."
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/80 text-gray-800 outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                                />
                            </div>

                            {/* COLOR SELECTION */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                    Choose Note Color
                                </label>

                                <div className="flex items-center gap-4 flex-wrap">

                                    {colorOptions.map((item) => (
                                        <button
                                            key={item.name}
                                            type="button"
                                            title={item.name}
                                            onClick={() => setColor(item.name)}
                                            style={{
                                                backgroundColor: item.color,
                                            }}
                                            className={`w-10 h-10 rounded-full border-2 transition ${
                                                color === item.name
                                                    ? "border-purple-700 scale-110"
                                                    : "border-white hover:scale-110"
                                            }`}
                                        />
                                    ))}

                                </div>
                            </div>

                            {/* ACTION BUTTONS */}
                            <div className="flex gap-3 pt-4">

                                <button
                                    onClick={handleUpdate}
                                    disabled={saving}
                                    className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50"
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                                <button
                                    onClick={handleCancel}
                                    disabled={saving}
                                    className="flex-1 bg-white text-gray-700 py-3 rounded-xl font-semibold border border-gray-200 hover:bg-gray-100 transition"
                                >
                                    Cancel
                                </button>

                            </div>

                        </div>

                    ) : (

                        /* VIEW NOTE DETAILS */
                        <div>

                            <div className="flex justify-between items-start gap-4 mb-8">

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                                        Note Title
                                    </p>

                                    <h2 className="text-3xl font-bold text-gray-800 break-words">
                                        {note.title}
                                    </h2>
                                </div>

                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="shrink-0 bg-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition"
                                >
                                    ✏️ Edit
                                </button>

                            </div>

                            <div className="border-t border-black/10 pt-6">

                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                                    Description
                                </p>

                                <p className="text-gray-700 leading-8 whitespace-pre-wrap break-words">
                                    {note.description}
                                </p>

                            </div>

                            <div className="border-t border-black/10 mt-8 pt-5 flex justify-between items-center flex-wrap gap-3">

                                <p className="text-sm text-gray-600">
                                    📅 Created on:{" "}
                                    {new Date(note.createdAt).toLocaleDateString("en-GB")}
                                </p>

                                <span className="text-xs font-medium text-gray-500 capitalize">
                                    {note.color} note
                                </span>

                            </div>

                        </div>

                    )}

                </div>

                {/* FOOTER */}
                <footer className="text-center mt-10">
                    <p className="text-sm text-gray-400">
                        Made with 💜 for your thoughts.
                    </p>
                </footer>

            </div>

        </main>
    );
}

// Suspense Wrapper - Required for useParams()
export default function NoteDetails() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-purple-50">
                    <p className="text-purple-700 font-medium">
                        Loading note...
                    </p>
                </div>
            }
        >
            <NoteDetailsContent />
        </Suspense>
    );
}
