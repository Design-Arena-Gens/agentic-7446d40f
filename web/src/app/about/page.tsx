export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">About Us</h1>
        <p className="max-w-prose text-zinc-600">
          Atlas Export & Trading is a global export management company helping buyers source
          reliable products and move them efficiently across borders.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-medium">Our Mission</h2>
          <p className="mt-2 text-sm text-zinc-700">
            To simplify international trade by providing transparent, dependable, and compliant
            export operations for businesses of all sizes.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-medium">Why Atlas</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700">
            <li>Supplier network vetted for quality and capacity</li>
            <li>Deep compliance expertise across regions and industries</li>
            <li>Data?driven logistics planning for on?time delivery</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
