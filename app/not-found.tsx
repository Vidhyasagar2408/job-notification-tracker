import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Page Not Found
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex items-center justify-center rounded border border-accent bg-accent px-4 py-2 font-sans text-body-sm font-medium text-background transition-colors duration-[175ms] ease-in-out hover:bg-accent/90"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
