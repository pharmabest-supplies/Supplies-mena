import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "1.75¢", label: "Per label" },
  { value: "24h", label: "Ships within" },
  { value: "62%", label: "Less than laser" },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#f0f7ff] to-[#dbeafe] overflow-hidden pt-12 lg:pt-20 pb-20 lg:pb-28">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/20 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[13px] font-bold mb-6">
              <CheckCircle2 className="w-4 h-4" />
              Thermal supplies for Ontario pharmacies
            </div>

            <h1 className="mb-6">
              Labels under <span className="text-blue-600">2¢ each.</span>
            </h1>

            <p className="text-slate-600 text-lg lg:text-xl leading-relaxed max-w-[540px] mb-10">
              Pharmacy-grade thermal Rx labels and receipt rolls, priced to cut your supply
              costs. Shipped from Toronto.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a href="#prices" className="btn-brand group">
                Shop Our Products
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="tel:+16474292677" className="btn-outline">
                Call to Order: (647) 429-2677
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-blue-200/50 max-w-[500px]">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-3xl font-extrabold text-slate-900">{s.value}</span>
                  <span className="text-[13px] font-semibold text-slate-500 uppercase tracking-wider mt-1">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[925/621] w-full rounded-[32px] overflow-hidden bg-white shadow-2xl shadow-blue-900/15 border border-white/60">
              <Image
                src="/hero-rolls.jpg"
                alt="Thermal Rx label roll and receipt roll"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
