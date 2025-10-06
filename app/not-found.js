import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center space-y-6">
      <h1 className="text-4xl font-serif">Page not found</h1>
      <p className="text-gray-600">The page you’re looking for doesn’t exist.</p>
      <Link href="/" className="inline-block rounded-2xl px-4 py-2 border hover:bg-gray-50">
        Go home
      </Link>
    </main>
  );
}
