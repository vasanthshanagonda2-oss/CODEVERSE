"use client";

import { useMemo, useState } from "react";

const money = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Math.max(0, value));

export default function SalaryCalculatorPage() {
  const [ctc, setCtc] = useState(600000);
  const [basicPercent, setBasicPercent] = useState(40);
  const [pfPercent, setPfPercent] = useState(12);
  const [professionalTax, setProfessionalTax] = useState(200);
  const [otherDeductions, setOtherDeductions] = useState(0);
  const [bonus, setBonus] = useState(0);

  const result = useMemo(() => {
    const annualBonus = Math.min(ctc, Math.max(0, bonus));
    const annualFixed = Math.max(0, ctc - annualBonus);
    const basic = annualFixed * basicPercent / 100;
    const monthlyBasic = basic / 12;
    const annualPF = monthlyBasic * pfPercent / 100 * 12;
    const annualProfessionalTax = Math.max(0, professionalTax) * 12;
    const annualOther = Math.max(0, otherDeductions);
    const estimatedAnnual = Math.max(0, annualFixed - annualPF - annualProfessionalTax - annualOther);
    return {
      basic,
      hra: basic * 0.5,
      annualPF,
      annualProfessionalTax,
      annualOther,
      estimatedAnnual,
      monthlyGross: annualFixed / 12,
      monthlyTakeHome: estimatedAnnual / 12,
      bonus: annualBonus
    };
  }, [ctc, basicPercent, pfPercent, professionalTax, otherDeductions, bonus]);

  const input = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Salary & CTC Calculator</h1>
        <p className="mt-2 text-slate-400">Estimate your monthly salary from an annual CTC in Indian rupees.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Salary details</h2>

            <label className="block text-sm text-slate-300">
              Annual CTC (₹)
              <input className={`${input} mt-2`} type="number" min="0" value={ctc} onChange={e => setCtc(Math.max(0, Number(e.target.value) || 0))} />
            </label>

            <label className="block text-sm text-slate-300">
              Basic salary (% of fixed CTC): {basicPercent}%
              <input className="mt-3 w-full accent-emerald-500" type="range" min="20" max="60" value={basicPercent} onChange={e => setBasicPercent(Number(e.target.value))} />
            </label>

            <label className="block text-sm text-slate-300">
              Employee PF (% of basic): {pfPercent}%
              <input className="mt-3 w-full accent-emerald-500" type="range" min="0" max="12" value={pfPercent} onChange={e => setPfPercent(Number(e.target.value))} />
            </label>

            <label className="block text-sm text-slate-300">
              Monthly professional tax (₹)
              <input className={input} type="number" min="0" value={professionalTax} onChange={e => setProfessionalTax(Math.max(0, Number(e.target.value) || 0))} />
            </label>

            <label className="block text-sm text-slate-300">
              Other annual deductions (₹)
              <input className={input} type="number" min="0" value={otherDeductions} onChange={e => setOtherDeductions(Math.max(0, Number(e.target.value) || 0))} />
            </label>

            <label className="block text-sm text-slate-300">
              Annual bonus included in CTC (₹)
              <input className={input} type="number" min="0" max={ctc} value={bonus} onChange={e => setBonus(Math.min(ctc, Math.max(0, Number(e.target.value) || 0)))} />
            </label>

            <button onClick={() => { setCtc(600000); setBasicPercent(40); setPfPercent(12); setProfessionalTax(200); setOtherDeductions(0); setBonus(0); }} className="rounded-xl border border-slate-700 px-4 py-2 text-sm">Reset calculator</button>
          </section>

          <section className="space-y-4">
            <div className="rounded-2xl border border-emerald-800 bg-emerald-950/40 p-6">
              <p className="text-sm text-emerald-300">Estimated monthly take-home</p>
              <p className="mt-2 text-3xl font-bold">{money(result.monthlyTakeHome)}</p>
              <p className="mt-2 text-sm text-slate-400">Estimated annual amount: {money(result.estimatedAnnual)}</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h2 className="mb-4 text-xl font-semibold">Estimated breakdown</h2>
              {[
                ["Monthly gross fixed salary", result.monthlyGross],
                ["Annual basic salary", result.basic],
                ["Estimated annual HRA component", result.hra],
                ["Annual employee PF", -result.annualPF],
                ["Annual professional tax", -result.annualProfessionalTax],
                ["Other annual deductions", -result.annualOther],
                ["Annual bonus component", result.bonus]
              ].map(([label, value]) => (
                <div key={String(label)} className="flex justify-between gap-3 border-b border-slate-800 py-3 text-sm">
                  <span className="text-slate-400">{label}</span>
                  <span className="font-medium">{money(Number(value))}</span>
                </div>
              ))}
            </div>
            <p className="text-xs leading-5 text-slate-500">
              This is a simplified estimate, not an official payroll or tax calculation. Actual take-home depends on your salary structure, applicable tax regime, income tax, state-specific professional tax, employer contributions and other benefits. HRA is displayed as an illustrative component and is not separately added to the take-home estimate.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
