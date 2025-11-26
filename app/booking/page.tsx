import Link from "next/link";
import CalendarEmbed from "./CalendarEmbed";

export default function BookingPage() {
  return (

      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-6">
     {/* Navigation bar */}
      <nav className="w-full bg-gray-800 shadow-md fixed top-0 z-50">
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

      <section className="w-full max-w-4xl bg-gray-800 rounded-lg shadow-lg p-8 my-20">
        <h2 className="text-3xl font-semibold mb-6 text-center">Book a Lesson</h2>
        <p className="mb-6 text-center">
          Select a time slot directly from my Google booking page below. 
          <br />
          Please note that bookings are subject to confirmation. Details will be finalized via email after you select a time.
        </p>
        <CalendarEmbed />
      </section>
    </main>
  );
}
