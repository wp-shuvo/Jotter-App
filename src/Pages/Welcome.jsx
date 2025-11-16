import { Link } from 'react-router';

export default function Welcome() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <div className="mb-10">
          <div className="w-16 h-16 mx-auto border-2 border-black rounded-xl flex items-center justify-center">
            <span className="text-3xl">🖊️</span>
          </div>
          <h1 className="text-4xl font-bold mt-4">Jotter</h1>
        </div>

        <h2 className="text-lg font-semibold text-gray-800">
          Your Notes, Organized. Automatically.
        </h2>

        <p className="text-gray-500 mt-2">
          Save your screenshots, PDFs, and notes in one place. Search
          efficiently and find what you need in seconds.
        </p>

        <Link
          to="/login"
          className="mt-8 block bg-black text-white w-full py-3 rounded-full font-semibold"
        >
          Get Started for free
        </Link>

        <Link
          to="https://www.youtube.com/shorts/QijWFU2j-dI"
          className="mt-4 underline block text-gray-700"
          target="_blank"
        >
          Watch How It Works
        </Link>
      </div>
    </div>
  );
}
