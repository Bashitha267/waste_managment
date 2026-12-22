import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <h1 className="text-4xl font-semibold text-forest">Page not found</h1>
      <p className="mt-4">The page you were looking for does not exist.</p>
      <Link href="/" className="btn-primary mt-8">Go to the home page</Link>
    </div>
  );
}
