import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Global export solutions, delivered with precision
          </h1>
          <p className="max-w-prose text-lg text-zinc-600">
            Atlas Export & Trading provides end?to?end international trade services
            from product sourcing and quality assurance to compliance, logistics,
            and last?mile delivery. We connect reliable manufacturers with buyers
            worldwide.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-100"
            >
              Get a Quote
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-zinc-500">On?time deliveries</dt>
              <dd className="text-3xl font-semibold">98.7%</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Active markets</dt>
              <dd className="text-3xl font-semibold">30+ countries</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Qualified suppliers</dt>
              <dd className="text-3xl font-semibold">250+</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Years experience</dt>
              <dd className="text-3xl font-semibold">12</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">Core Services</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Sourcing & Procurement",
              body:
                "Identify, audit, and negotiate with manufacturers to meet your specifications and budgets.",
            },
            {
              title: "Quality & Compliance",
              body:
                "Third?party inspections, certifications, and export documentation across major standards.",
            },
            {
              title: "Logistics & Freight",
              body:
                "Multimodal shipping, customs brokerage, and last?mile delivery with real?time tracking.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-medium">{card.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">Featured Markets</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { name: "Agriculture", desc: "Grains, pulses, spices, and fresh produce." },
            { name: "Industrial", desc: "Metals, machinery, tools, and safety gear." },
            { name: "Consumer", desc: "Textiles, home goods, and packaged foods." },
          ].map((m) => (
            <div key={m.name} className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="font-medium">{m.name}</div>
              <div className="mt-1 text-sm text-zinc-600">{m.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-zinc-900 px-6 py-8 text-white">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-medium">Ready to discuss your next shipment?</h3>
            <p className="mt-1 text-zinc-300">
              Share your product list and target destination. We?ll respond within 24 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
}
