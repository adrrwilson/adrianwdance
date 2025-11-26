// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-gray-900 text-white sticky top-0">
      {/* Navigation bar - stays at the top */}
      <nav className="w-full bg-gray-800 shadow-md fixed top-0">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Centered site name */}
          <div className="flex-1 flex justify-center">
            <span className="text-xl font-bold">adrianwdance</span>
          </div>

          {/* Nav links aligned right */}
          <div className="absolute right-4 top-4 flex space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/about" className="hover:text-blue-400">About</Link>
            <Link href="/contact" className="hover:text-blue-400">Contact</Link>
            <Link href="/booking" className="hover:text-blue-400">Booking</Link>
          </div>
        </div>
      </nav>

      {/* Hero section - centered content */}
      <section className="flex flex-col items-center justify-center flex-grow text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-4">
          Private Dance Lessons
        </h1>
        <p className="text-xl mb-8">
          8 years of experience helping students move with confidence.
        </p>
        <Link
          href="/booking"
          className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
        >
          Book a Lesson
        </Link>
      </section>
    </main>
  );
}
