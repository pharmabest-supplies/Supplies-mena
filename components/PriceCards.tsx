import { Printer } from "lucide-react";

const cards = [
  { name: "Thermal Rx Labels", price: "$210.22", regular: "$233.58", per: "Only 1.75¢ per label" },
  { name: "Thermal Receipt Rolls", price: "$185.40", regular: "$206.00", per: "Only 1.55¢ per receipt" },
];

const tiers = [
  { qty: "1–3 boxes", label: "$210.22", receipt: "$185.40" },
  { qty: "4+ boxes", label: "$205.55", receipt: "$181.28" },
  { qty: "8+ boxes", label: "$200.88", receipt: "$177.16" },
];

export default function PriceCards() {
  return (
    <section id="prices" className="bg-white py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <div className="section-label mb-4">Essential Supplies</div>
          <h2 className="mb-4 text-slate-900">Premium quality, lowest prices</h2>
          <p className="text-slate-600 text-lg">Per box of 12,000. All prices in CAD, before tax.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {cards.map((c) => (
            <div
              key={c.name}
              className="rounded-[28px] border-2 border-blue-600 bg-white p-8 lg:p-10 shadow-xl shadow-blue-900/5"
            >
              <div className="text-[14px] font-extrabold uppercase tracking-widest text-blue-600 mb-2">{c.name}</div>
              <div className="text-slate-600 mb-2">Box of 12,000</div>
              <div className="text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-2">{c.price}</div>
              <div className="text-slate-500 mb-6">
                Regular price <span className="line-through">{c.regular}</span>
              </div>
              <div className="rounded-full bg-blue-600 text-white text-center font-bold text-lg py-4">{c.per}</div>
            </div>
          ))}
        </div>

        <div className="rounded-[28px] bg-slate-50 border border-slate-100 p-8 lg:p-10 mb-12">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Buy more, pay less per box</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div key={t.qty} className="rounded-2xl bg-white border border-slate-200 p-6">
                <div className="font-extrabold text-blue-600 text-lg mb-3">{t.qty}</div>
                <div className="flex justify-between text-slate-600"><span>Labels</span><b className="text-slate-900">{t.label}</b></div>
                <div className="flex justify-between text-slate-600 mt-2"><span>Receipts</span><b className="text-slate-900">{t.receipt}</b></div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border-2 border-blue-600 p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Printer className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[14px] font-extrabold uppercase tracking-widest text-blue-600 mb-1">White Thermal Printer</div>
              <p className="text-slate-600 text-lg max-w-xl">
                Built for high-volume pharmacy label printing. Pay in instalments at checkout with
                Shop Pay, where eligible.
              </p>
            </div>
          </div>
          <div className="text-5xl font-extrabold text-slate-900">$460</div>
        </div>
      </div>
    </section>
  );
}
