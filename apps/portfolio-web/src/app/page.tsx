import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-dark">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">skøld.</h1>
        <p className="text-gray-400 mb-8">Creating unique brands.</p>
        <p className="text-sm text-gray-500">
          Access your portfolio via <code className="bg-white/10 px-2 py-1 rounded">/p/your-slug</code>
        </p>
      </div>
    </main>
  );
}
