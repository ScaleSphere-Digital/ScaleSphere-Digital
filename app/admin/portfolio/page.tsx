"use client";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PortfolioItem { id: string; title: string; client: string; category: string; challenge: string; solution: string; results: string; tags: string; published: boolean; createdAt: string; }
const CATEGORIES = ["Web", "SEO", "Social Media", "Security", "Branding", "IT"];
const empty = { title: "", client: "", category: "Web", challenge: "", solution: "", results: "", tags: "", published: false };

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const fetch_ = async () => { setLoading(true); const r = await fetch("/api/admin/portfolio"); setItems(await r.json()); setLoading(false); };
  useEffect(() => { fetch_(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setShowForm(true); };
  const openEdit = (p: PortfolioItem) => { setEditing(p); setForm({ title: p.title, client: p.client, category: p.category, challenge: p.challenge, solution: p.solution, results: p.results, tags: p.tags, published: p.published }); setShowForm(true); };

  const save = async () => {
    setSaving(true);
    const method = editing ? "PUT" : "POST";
    const body = editing ? { ...form, id: editing.id } : form;
    await fetch("/api/admin/portfolio", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaving(false); setShowForm(false); fetch_();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this portfolio item?")) return;
    await fetch("/api/admin/portfolio", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetch_();
  };

  const toggle = async (p: PortfolioItem) => {
    await fetch("/api/admin/portfolio", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, published: !p.published }) });
    fetch_();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-white font-black text-2xl uppercase">Portfolio</h1><p className="text-blue-grey text-sm">{items.length} case studies</p></div>
        <button onClick={openNew} className="flex items-center gap-2 bg-teal text-navy font-bold px-4 py-2.5 rounded-lg text-sm hover:bg-teal/90 transition-all"><Plus size={16} /> Add Item</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={24} className="animate-spin text-teal" /></div>
      ) : items.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center text-blue-grey">No portfolio items yet.</div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/5 text-left">{["Project", "Client", "Category", "Status", "Actions"].map(h => <th key={h} className="px-4 py-3 text-blue-grey font-semibold text-xs uppercase tracking-wider">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-white/5">
              {items.map((p) => (
                <tr key={p.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3 text-white font-medium">{p.title}</td>
                  <td className="px-4 py-3 text-blue-grey">{p.client}</td>
                  <td className="px-4 py-3"><span className="px-2 py-1 rounded bg-teal/10 text-teal text-xs">{p.category}</span></td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${p.published ? "bg-teal/15 text-teal" : "bg-white/5 text-blue-grey"}`}>{p.published ? "Live" : "Draft"}</span></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><button onClick={() => toggle(p)} className="p-1.5 text-blue-grey hover:text-teal transition-colors">{p.published ? <EyeOff size={15} /> : <Eye size={15} />}</button><button onClick={() => openEdit(p)} className="p-1.5 text-blue-grey hover:text-teal transition-colors"><Pencil size={15} /></button><button onClick={() => del(p.id)} className="p-1.5 text-blue-grey hover:text-coral transition-colors"><Trash2 size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center pt-10 px-4 overflow-y-auto">
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="bg-navy-light border border-white/10 rounded-2xl p-6 w-full max-w-xl mb-10">
              <h2 className="text-white font-bold text-lg mb-5">{editing ? "Edit Portfolio Item" : "New Portfolio Item"}</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs text-blue-grey mb-1 block">Project Title</label><input className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
                  <div><label className="text-xs text-blue-grey mb-1 block">Client Name</label><input className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} /></div>
                </div>
                <div><label className="text-xs text-blue-grey mb-1 block">Category</label><select className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
                {[{ label: "Challenge", key: "challenge" }, { label: "Solution", key: "solution" }, { label: "Results (comma-separated)", key: "results" }, { label: "Tags (comma-separated)", key: "tags" }].map(f => (
                  <div key={f.key}><label className="text-xs text-blue-grey mb-1 block">{f.label}</label><textarea className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal resize-none" rows={3} value={form[f.key as keyof typeof form] as string} onChange={e => setForm({ ...form, [f.key]: e.target.value })} /></div>
                ))}
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} className="accent-teal" /><span className="text-sm text-blue-grey">Publish to website</span></label>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={save} disabled={saving} className="flex items-center gap-2 bg-teal text-navy font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-teal/90 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : null}{saving ? "Saving..." : "Save Item"}</button>
                <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-lg text-sm text-blue-grey border border-white/10 hover:border-white/20">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
