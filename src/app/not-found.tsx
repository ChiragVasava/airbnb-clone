import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      <h1 className="text-6xl font-bold text-neutral-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-neutral-700 mb-2">Page Not Found</h2>
      <p className="text-neutral-500 mb-6">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#FF385C] text-white font-semibold rounded-xl hover:bg-[#E00B41] transition-colors"
      >
        Go back home
      </Link>
    </div>
  );
}
