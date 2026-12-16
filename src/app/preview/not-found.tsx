import Link from "next/link";

export default function PreviewNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center text-neutral-900">
      <p className="font-mono text-xs text-neutral-400">404</p>
      <h1 className="mt-2 text-lg font-semibold">Preview not found</h1>
      <Link
        href="/"
        className="mt-4 rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white"
      >
        Back to Design Codex
      </Link>
    </div>
  );
}
