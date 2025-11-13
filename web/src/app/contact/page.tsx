export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
        <p className="max-w-prose text-zinc-600">
          Share your product list, target incoterms, and destination port. We typically respond
          within 24 hours.
        </p>
      </header>

      <form
        className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
        action="https://formspree.io/f/xpwaqgrn"
        method="POST"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              required
              name="name"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Company</label>
            <input
              name="company"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              required
              type="email"
              name="email"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Destination</label>
            <input
              name="destination"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea
            required
            name="message"
            rows={5}
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-zinc-500">We never share your information.</p>
          <button
            type="submit"
            className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Send Inquiry
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-700">
        Prefer email? Write to <a className="underline" href="mailto:sales@atlas-export.example">sales@atlas-export.example</a>
      </div>
    </div>
  );
}
