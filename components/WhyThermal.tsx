const rows = [
  { name: "Paper", note: "Laser label sheet vs thermal label + receipt", laser: "5.7¢", thermal: "3.7¢", save: "2.0¢" },
  { name: "Toner (ink)", note: "Thermal prints with heat, no ink or toner", laser: "3.4¢", thermal: "0¢", save: "3.4¢" },
  { name: "Maintenance & spare parts", note: "Imaging unit, fuser kit, rollers", laser: "0.4¢", thermal: "0¢", save: "0.4¢" },
];

const years = [
  { rx: 100, laser: "$2.9k", thermal: "$1.1k", save: "$1.8k", lh: 29, th: 11 },
  { rx: 200, laser: "$5.7k", thermal: "$2.2k", save: "$3.5k", lh: 57, th: 22 },
  { rx: 300, laser: "$8.6k", thermal: "$3.3k", save: "$5.3k", lh: 86, th: 33 },
  { rx: 400, laser: "$11.5k", thermal: "$4.4k", save: "$7.1k", lh: 115, th: 44 },
];

export default function WhyThermal() {
  return (
    <section id="why-thermal" className="bg-slate-50 py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <div className="section-label mb-4">For pharmacies printing prescription labels</div>
          <h2 className="mb-4 text-slate-900">Still printing labels on laser?</h2>
          <p className="text-slate-600 text-xl leading-relaxed">
            Thermal cuts your cost per prescription by <b className="text-slate-900">62%</b>: no toner,
            no laser parts, and cheaper paper.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="rounded-[28px] bg-slate-200/70 p-8 lg:p-10">
            <div className="text-[14px] font-extrabold uppercase tracking-widest text-slate-500">Laser</div>
            <div className="text-7xl lg:text-8xl font-extrabold text-slate-500 leading-none my-3">9.6¢</div>
            <div className="text-slate-500 text-lg">per prescription: paper, toner and parts</div>
          </div>
          <div className="rounded-[28px] bg-blue-600 text-white p-8 lg:p-10">
            <div className="text-[14px] font-extrabold uppercase tracking-widest">Thermal</div>
            <div className="text-7xl lg:text-8xl font-extrabold leading-none my-3">3.7¢</div>
            <div className="text-lg">per prescription: label and receipt. You save 5.9¢</div>
          </div>
        </div>

        <div className="rounded-[28px] bg-white border-2 border-blue-600 px-6 lg:px-10 py-4 mb-16 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="text-[12px] font-bold uppercase tracking-widest text-slate-500">
                <th className="py-4 pr-4 font-bold">Where the saving comes from, per prescription</th>
                <th className="py-4 px-4 text-right font-bold">Laser</th>
                <th className="py-4 px-4 text-right font-bold">Thermal</th>
                <th className="py-4 pl-4 text-right font-bold">You save</th>
              </tr>
            </thead>
            <tbody className="text-xl font-semibold">
              {rows.map((r) => (
                <tr key={r.name} className="border-t border-slate-200">
                  <td className="py-5 pr-4">
                    <div className="font-bold text-slate-900">{r.name}</div>
                    <div className="text-sm font-medium text-slate-500">{r.note}</div>
                  </td>
                  <td className="py-5 px-4 text-right text-slate-500">{r.laser}</td>
                  <td className="py-5 px-4 text-right text-blue-600">{r.thermal}</td>
                  <td className="py-5 pl-4 text-right font-extrabold text-green-700">{r.save}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-900 text-2xl font-extrabold">
                <td className="py-5 pr-4 text-slate-900">Total per prescription</td>
                <td className="py-5 px-4 text-right text-slate-500">9.6¢</td>
                <td className="py-5 px-4 text-right text-blue-600">3.7¢</td>
                <td className="py-5 pl-4 text-right text-green-700">5.9¢</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-3xl font-extrabold text-slate-900 mb-2">What your pharmacy spends in a year</h3>
        <div className="flex gap-6 text-sm text-slate-500 mb-8">
          <span><span className="text-slate-400">■</span> Laser (paper, toner, parts)</span>
          <span><span className="text-blue-600">■</span> Thermal</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-b-4 border-slate-900 items-end pb-0">
          {years.map((y) => (
            <div key={y.rx} className="flex items-end justify-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-bold text-slate-500">{y.laser}</span>
                <div className="w-11 rounded-t-md bg-slate-400" style={{ height: y.lh * 1.4 }} />
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-bold text-blue-600">{y.thermal}</span>
                <div className="w-11 rounded-t-md bg-blue-600" style={{ height: y.th * 1.4 }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center mt-4 mb-8">
          {years.map((y) => (
            <div key={y.rx}>
              <div className="text-xl font-bold text-slate-900">{y.rx} Rx/day</div>
              <div className="text-xl font-extrabold text-green-700">save {y.save}/yr</div>
            </div>
          ))}
        </div>

        <p className="text-[13px] leading-relaxed text-slate-500 max-w-5xl">
          1 laser sheet vs 1 thermal label + 1 receipt per prescription, 300 days a year. Laser sheet:
          $57.07 per 1,000 (national pharmacy wholesaler). Lexmark MS621 supplies at rated 5% coverage:
          toner $688.04 / 20,000 pages, imaging unit $139.99 / 60,000, fuser kit $368.16 / 200,000.
          Thermal at Pharmabest regular prices ($233.58 labels, $206 receipts per 12,000). Jams, wasted
          sheets and service calls not counted. CAD before tax, November 2026.
        </p>
      </div>
    </section>
  );
}
