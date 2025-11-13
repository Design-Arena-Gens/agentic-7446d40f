export const metadata = {
  title: "Markets",
};

export default function MarketsPage() {
  const regions = [
    {
      name: "North America",
      desc: "Distribution partners across US and Canada for industrial and consumer goods.",
    },
    {
      name: "Europe",
      desc: "Regulatory?compliant shipments with CE, REACH, and food safety standards.",
    },
    {
      name: "Middle East",
      desc: "Durable goods and food staples tailored to regional requirements.",
    },
    {
      name: "Africa",
      desc: "Project cargo, agri?inputs, and consumer essentials to key ports.",
    },
    {
      name: "South & Southeast Asia",
      desc: "Cross?border consolidation and rapid replenishment cycles.",
    },
    {
      name: "Latin America",
      desc: "Customs?ready documentation and last?mile partners across major metros.",
    },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Markets</h1>
        <p className="max-w-prose text-zinc-600">
          We operate in over 30 countries with local expertise and trusted logistics partners.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {regions.map((r) => (
          <div key={r.name} className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-medium">{r.name}</h2>
            <p className="mt-2 text-sm text-zinc-700">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
