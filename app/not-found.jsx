import Link from "next/link";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main className="min-h-svh px-[6%] flex flex-col items-center justify-center gap-4 text-center">
      <p className="text-lg">404</p>
      <h1 className="text-4xl sm:text-5xl">Page Not Found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link
        href="/"
        className="mt-4 px-10 py-3 rounded-full bg-black text-white transition hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/80"
      >
        Back to Home
      </Link>
    </main>
  );
}
