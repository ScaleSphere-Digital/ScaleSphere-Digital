"use client";
import { useState, useEffect } from "react";
import { Pencil, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Package { id: string; name: string; monthlyPrice: number; annualPrice: number; description: string; features: string; popular: boolean; accent: string; }

export default function AdminPricingPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Package | null>(null);
  const [form, setForm] = useState<Partial<Package>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetch_ = async () => { setLoading(true); const r = await fetch("/api/admin/pricing"); setPackages(await r.json()); setLoading(false); };
  useEffect(() => { fetch_(); }, []);

  const openEdit = (p: Package) => { setEditing(p); setForm({ monthlyPrice: p.monthlyPrice, annualPrice: p.annualPrice, description: p.description, features: p.features, popular: p.popular }); };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    await fetch("/api/admin/pricing", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editing.id, ...form }) });
    setSaving(false); setSaved(true); setEditing(null); fetch_();
    setTimeout(() => setSaved(false), 3000);
  };

  const accentColor = (a: string) => a === "coral" ? "text-coral" : a === "blue-grey" ? "text-blue-grey" : a === "white" ? "text-white" : "text-teal";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-white font-black text-2xl uppercase">Pricing</h1><p className="text-blue-grey text-sm">Manage package prices and features</p></div>
        {saved && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 bg-teal/15 text-teal text-sm px-4 py-2 rounded-lg border border-teal/20">
            <CheckCircle2 size={16} /> Saved
          </motion.div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={24} className="animate-spin text-teal" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <div key={pkg.id} className="glass rounded-xl p-5 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className={`font-black text-lg ${accentColor(pkg.accent)}`}>{pkg.name}</h2>
                  {pkg.popular && <span className="text-xs bg-coral/15 text-coral px-2 py-0.5 rounded-full">Most Popular</span>}
                </div>
                <button onClick={() => openEdit(pkg)} className="p-2 text-blue-grey hover:text-teal transition-colors rounded-lg hover:bg-teal/10"><Pencil size={16} /></button>
              </div>
              <div className="flex gap-6 mb-3">
                <div><div className="text-white font-black text-2xl">{pkg.monthlyPrice === 0 ? "Custom" : `£${pkg.monthlyPrice}`}</div><div className="text-blue-grey text-xs">per month</div></div>
                <div><div className="text-white font-bold text-xl">{pkg.annualPrice === 0 ? "Custom" : `£${pkg.annualPrice}`}</div><div className="text-blue-grey text-xs">annual rate</div></div>
              </div>
              <p className="text-blue-grey text-sm mb-3">{pkg.description}</p>
              <ul className="space-y-1">
                {JSON.parse(pkg.features).map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-blue-grey"><span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {editing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center pt-10 px-4 overflow-y-auto">
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="bg-navy-light border border-white/10 rounded-2xl p-6 w-full max-w-lg mb-10">
              <h2 className="text-white font-bold text-lg mb-5">Edit {editing.name}</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs text-blue-grey mb-1 block">Monthly Price (£)</label><input type="number" className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.monthlyPrice} onChange={e => setForm({ ...form, monthlyPrice: Number(e.target.value) })} /></div>
                  <div><label className="text-xs text-blue-grey mb-1 block">Annual Price (£)</label><input type="number" className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.annualPrice} onChange={e => setForm({ ...form, annualPrice: Number(e.target.value) })} /></div>
                </div>
                <div><label className="text-xs text-blue-grey mb-1 block">Description</label><input className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
                <div>
                  <label className="text-xs text-blue-grey mb-1 block">Features (one per line)</label>
                  <textarea
                    className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal resize-none font-mono"
                    rows={6}
                    value={JSON.parse(form.features ?? "[]").join("\n")}
                    onChange={e => setForm({ ...form, features: JSON.stringify(e.target.value.split("\n").filter(Boolean)) })}
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.popular} onChange={e => setForm({ ...form, popular: e.target.checked })} className="accent-teal" /><span className="text-sm text-blue-grey">Mark as Most Popular</span></label>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={save} disabled={saving} className="flex items-center gap-2 bg-teal text-navy font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-teal/90 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : null}{saving ? "Saving..." : "Save Changes"}</button>
                <button onClick={() => setEditing(null)} className="px-5 py-2.5 rounded-lg text-sm text-blue-grey border border-white/10 hover:border-white/20">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
