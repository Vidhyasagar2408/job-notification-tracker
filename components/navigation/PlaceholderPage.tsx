interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">{title}</h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        This section will be built in the next step.
      </p>
    </div>
  );
}
