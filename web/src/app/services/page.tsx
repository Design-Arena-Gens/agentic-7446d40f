export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  const services = [
    {
      title: "Sourcing & Procurement",
      points: [
        "Supplier discovery and due diligence",
        "RFQ management and negotiation",
        "Factory audits and capacity checks",
      ],
    },
    {
      title: "Quality & Compliance",
      points: [
        "Pre?shipment inspections (PSI)",
        "Certification management (ISO, CE, FDA, etc.)",
        "Export documentation and letters of credit",
      ],
    },
    {
      title: "Logistics & Freight",
      points: [
        "Sea, air, and rail freight",
        "Customs brokerage",
        "Last?mile delivery and tracking",
      ],
    },
    {
      title: "Trade Finance",
      points: [
        "Flexible payment terms",
        "Escrow and LC support",
        "Risk mitigation advice",
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
        <p className="max-w-prose text-zinc-600">
          Comprehensive export operations from supplier selection to delivery at destination.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.title} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-medium">{s.title}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
