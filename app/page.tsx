import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Stop Missing The Right Jobs.
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Link
        href="/settings"
        className="mt-6 inline-flex items-center justify-center rounded border border-accent bg-accent px-4 py-2 font-sans text-body-sm font-medium text-background transition-colors duration-[175ms] ease-in-out hover:bg-accent/90"
      >
        Start Tracking
      </Link>
    </div>
  );
}
