

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-6">

      {/* Main Card */}
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md text-center">

        {/* Title */}
        <h1 className="text-4xl font-bold text-blue-600">
          Office Tracker
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 mt-3">
          Every employee, every task, every salary<br></br>organized in one place
        </p>


        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <Link
            href="/signup"
            className="bg-blue-600 text-white px-5 py-3 rounded-xl w-full hover:scale-105 transition"
          >
            Signup
          </Link>

          <Link
            href="/login"
            className="bg-gray-800 text-white px-5 py-3 rounded-xl w-full hover:scale-105 transition"
          >
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}