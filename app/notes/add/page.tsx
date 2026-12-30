
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

export default function AddNote() {

    const { data: session, status } = useSession();
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedColor, setSelectedColor] = useState("yellow");
    const [saving, setSaving] = useState(false);

    const colors = [
        { name: "yellow", color: "#FEF3C7" },
        { name: "purple", color: "#EDE9FE" },
        { name: "pink", color: "#FCE7F3" },
        { name: "blue", color: "#DBEAFE" },
        { name: "green", color: "#DCFCE7" },
    ];

    useEffect(() => {
        if (status === "unauthenticated") {
            router.replace("/login");
        }
    }, [status, router]);

    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    if (!session) return null;

    // SAVE NOTE USING POST API
    const handleSave = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            alert("Please enter title and description");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch("/api/notes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    color: selectedColor,
                    userMail: session.user?.email,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to save note");
                return;
            }

            alert("Note saved successfully!");

            router.push("/notes");
            router.refresh();

        } catch (error) {
            console.log("Save error:", error);
            alert("Something went wrong");
        } finally {
            setSaving(false);
        }
    };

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

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-gray-800">
                                {session.user?.name || "User"}
                            </p>
                            <p className="text-xs text-gray-400">
                                Personal Workspace
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                            {session.user?.name?.charAt(0) || "U"}
                        </div>
                    </div>

                </div>
            </nav>

            {/* MAIN CONTENT */}
            <div className="max-w-4xl mx-auto px-5 py-10">

                <Link
                    href="/notes"
                    className="inline-flex items-center gap-2 text-purple-500 hover:text-purple-700 font-medium mb-8"
                >
                    ← Back
                </Link>

                <div className="mb-8">
                    <p className="text-purple-600 font-semibold text-sm mb-2">
                        YOUR PERSONAL WORKSPACE
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Create a New Note
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Write down your thoughts and keep your ideas organized.
                    </p>
                </div>

                {/* FORM */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10">

                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
                            ✍️
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-800">
                                Note Details
                            </h2>
                            <p className="text-sm text-gray-400">
                                Fill in the details below
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSave}>

                        {/* TITLE */}
                        <div className="mb-7">
                            <label className="block text-gray-700 font-semibold mb-3">
                                Note Title
                            </label>

                            <input
                                type="text"
                                placeholder="Give your note a title..."
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                            />
                        </div>

                        {/* DESCRIPTION */}
                        <div className="mb-7">
                            <label className="block text-gray-700 font-semibold mb-3">
                                Description
                            </label>

                            <textarea
                                rows={8}
                                placeholder="Start writing your thoughts here..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-none"
                            />

                            <p className="text-xs text-gray-400 mt-2 text-right">
                                {description.length} characters
                            </p>
                        </div>

                        {/* COLOR */}
                        <div className="mb-9">
                            <label className="block text-gray-700 font-semibold mb-4">
                                Choose Note Color
                            </label>

                            <div className="flex gap-4 flex-wrap">
                                {colors.map((item) => (
                                    <button
                                        key={item.name}
                                        type="button"
                                        onClick={() => setSelectedColor(item.name)}
                                        title={item.name}
                                        className={`w-10 h-10 rounded-full border-2 ${
                                            selectedColor === item.name
                                                ? "border-purple-600 scale-110"
                                                : "border-transparent"
                                        }`}
                                        style={{ backgroundColor: item.color }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* PREVIEW */}
                        <div className="mb-8">
                            <label className="block text-gray-700 font-semibold mb-4">
                                Note Preview
                            </label>

                            <div
                                className="rounded-xl p-5 min-h-32"
                                style={{
                                    backgroundColor:
                                        colors.find(c => c.name === selectedColor)?.color
                                }}
                            >
                                <h3 className="font-bold text-gray-800 mb-2">
                                    {title || "Your note title"}
                                </h3>

                                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                    {description || "Your note description will appear here..."}
                                </p>
                            </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex flex-col sm:flex-row gap-3 border-t border-gray-100 pt-7">

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-semibold transition"
                            >
                                {saving ? "Saving..." : "Save Note"}
                            </button>

                            <button
                                type="button"
                                onClick={() => router.push("/notes")}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3 rounded-xl font-semibold transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </main>
    );
}
