
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  
  return (
    <main className="min-h-screen flex items-center justify-center bg-purple-50 px-4 py-10">
      <section className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 p-6 md:p-12">
          {/* Left Content */}
          <div className="text-center md:text-left">
            <span className="inline-block bg-purple-100 text-purple-700 px-5 py-2 rounded-full text-sm font-semibold mb-8">
              ✨ Your Personal Workspace
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to
              <span className="block text-purple-600">
                Note App
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              A simple note-taking app built with Next.js
              and Tailwind CSS.
            </p>
            <p className="text-gray-500 leading-7 mb-8">
              This app allows you to create, edit, and delete
              notes. You can also view your notes in a list
              or in detail. Sign up or log in to get started!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="login" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition duration-300 shadow-md">
                Login
              </Link>
              <Link href="register" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-full font-semibold transition duration-300">
                Register
              </Link>

            </div>

          </div>

          {/* Right Image */}
          <div className="flex justify-center items-center">

            <Image
              src="/note.png"
              alt="Note taking notebook illustration"
              width={1536}
              height={1024}
              priority
              className="w-full h-auto object-contain"
            />

          </div>

        </div>

      </section>

    </main>
  );
}
