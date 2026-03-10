import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-dark">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">Portfolio not found</p>
        <p className="text-sm text-gray-500 mb-8">
          The portfolio you're looking for doesn't exist or hasn't been published yet.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
