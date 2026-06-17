"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="text-center space-y-4">

        <h1 className="text-2xl font-bold text-red-400">
          Something went wrong 🚨
        </h1>

        <p className="text-zinc-400">
          {error.message}
        </p>

        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-violet-600 rounded-xl hover:bg-violet-500"
        >
          Try Again
        </button>

      </div>
    </main>
  );
}