"use client";

import { useMemo, useState } from "react";

type Item = { id: string; description: string; quantity: number; price: number };

export default function InvoiceGeneratorPage() {
  const [invoiceNo, setInvoiceNo] = useState("CV-001");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState("");
  const [business, setBusiness] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [client, setClient] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [gst, setGst] = useState(18);
  const [items, setItems] = useState<Item[]>([
    { id: "1", description: "Web development service", quantity: 1, price: 10000 }
  ]);
  const [notes, setNotes] = useState("Thank you for your business!");

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const tax = subtotal * gst / 100;
    return { subtotal, tax, total: subtotal + tax };
  }, [items, gst]);

  const money = (amount: number) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency, maximumFractionDigits: 2
  }).format(amount);

  const input = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white";

  function updateItem(id: string, field: keyof Item, value: string | number) {
    setItems(old => old.map(item => item.id === id ? { ...item, [field]: value } : item));
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Freelance Invoice Generator</h1>
        <p className="mt-2 text-slate-400">Create professional invoices with automatic totals and tax calculations.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Invoice details</h2>
            <input className={input} placeholder="Invoice number" value={invoiceNo} onChange={e => setInvoiceNo(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <input className={input} type="date" value={date} onChange={e => setDate(e.target.value)} />
              <input className={input} type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
            </div>

            <h3 className="pt-2 font-semibold">Your business</h3>
            <input className={input} placeholder="Business / freelancer name" value={business} onChange={e => setBusiness(e.target.value)} />
            <input className={input} placeholder="Your email" value={businessEmail} onChange={e => setBusinessEmail(e.target.value)} />

            <h3 className="pt-2 font-semibold">Bill to</h3>
            <input className={input} placeholder="Client name / company" value={client} onChange={e => setClient(e.target.value)} />
            <input className={input} placeholder="Client email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} />

            <h3 className="pt-2 font-semibold">Services and products</h3>
            {items.map(item => (
              <div key={item.id} className="space-y-2 rounded-xl border border-slate-700 p-3">
                <input className={input} placeholder="Description" value={item.description} onChange={e => updateItem(item.id, "description", e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <input className={input} type="number" min="0" placeholder="Quantity" value={item.quantity} onChange={e => updateItem(item.id, "quantity", Math.max(0, Number(e.target.value) || 0))} />
                  <input className={input} type="number" min="0" placeholder="Unit price" value={item.price} onChange={e => updateItem(item.id, "price", Math.max(0, Number(e.target.value) || 0))} />
                </div>
                <button onClick={() => setItems(old => old.filter(x => x.id !== item.id))} className="text-sm text-red-400">Remove item</button>
              </div>
            ))}
            <button onClick={() => setItems(old => [...old, { id: crypto.randomUUID(), description: "", quantity: 1, price: 0 }])} className="rounded-xl border border-emerald-700 px-4 py-2 text-sm text-emerald-400">+ Add item</button>

            <h3 className="pt-2 font-semibold">Tax and payment</h3>
            <div className="grid grid-cols-2 gap-3">
              <select className={input} value={currency} onChange={e => setCurrency(e.target.value)}>
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
              <select className={input} value={gst} onChange={e => setGst(Number(e.target.value))}>
                <option value={0}>No tax (0%)</option>
                <option value={5}>5% tax</option>
                <option value={12}>12% tax</option>
                <option value={18}>18% tax</option>
                <option value={28}>28% tax</option>
              </select>
            </div>
            <textarea className={input} rows={3} placeholder="Payment instructions or additional notes" value={notes} onChange={e => setNotes(e.target.value)} />
            <button onClick={() => window.print()} className="w-full rounded-xl bg-emerald-500 p-3 font-semibold text-slate-950">Print / Save Invoice as PDF</button>
          </section>

          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-9">
            <article id="invoice-preview" className="space-y-7">
              <header className="flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">INVOICE</p>
                  <h2 className="mt-2 text-2xl font-bold">{business || "Your Business"}</h2>
                  <p className="mt-1 text-sm text-slate-500">{businessEmail}</p>
                </div>
                <div className="text-sm">
                  <p><strong>Invoice:</strong> {invoiceNo}</p>
                  <p><strong>Date:</strong> {date}</p>
                  <p><strong>Due:</strong> {dueDate || "Not specified"}</p>
                </div>
              </header>

              <section>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Bill To</p>
                <p className="mt-2 font-semibold">{client || "Client name"}</p>
                <p className="text-sm text-slate-500">{clientEmail}</p>
              </section>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-500">
                      <th className="py-3">Description</th>
                      <th className="py-3 text-right">Qty</th>
                      <th className="py-3 text-right">Price</th>
                      <th className="py-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(item => (
                      <tr key={item.id} className="border-b border-slate-100">
                        <td className="py-3">{item.description || "Service"}</td>
                        <td className="py-3 text-right">{item.quantity}</td>
                        <td className="py-3 text-right">{money(item.price)}</td>
                        <td className="py-3 text-right">{money(item.quantity * item.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="ml-auto max-w-xs space-y-3 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>{money(totals.subtotal)}</span></div>
                <div className="flex justify-between"><span>Tax ({gst}%)</span><span>{money(totals.tax)}</span></div>
                <div className="flex justify-between border-t border-slate-300 pt-3 text-lg font-bold"><span>Total</span><span>{money(totals.total)}</span></div>
              </div>

              <footer className="border-t border-slate-200 pt-5">
                <p className="font-semibold">Notes</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{notes}</p>
                <p className="mt-8 text-center text-xs text-slate-400">Thank you for your business.</p>
              </footer>
            </article>
          </section>
        </div>
        <p className="mt-5 text-xs text-slate-500">Tax is a user-selected estimate. Confirm applicable tax rules and invoice requirements before issuing invoices.</p>
      </div>

      <style jsx global>{`
        @media print {
          @page { size: A4; margin: 15mm; }
          body { background: white !important; }
          body * { visibility: hidden; }
          #invoice-preview, #invoice-preview * { visibility: visible; }
          #invoice-preview { position: absolute; left: 0; top: 0; width: 100%; padding: 0; color: #111827 !important; }
        }
      `}</style>
    </main>
  );
}
