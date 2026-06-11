"use client";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Client { id: string; name: string; company: string; email: string; phone?: string; service: string; status: string; notes?: string; joinedAt: string; }
const SERVICES = ["Web Design", "SEO", "Social Media", "Cyber Security", "IT Support", "Branding", "Package/Retainer"];
const STATUSES = ["active", "inactive", "prospect"];
const empty = { name: "", company: "", email: "", phone: "", service: "Web Design", status: "active", notes: "" };

export default function AdminClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const fetch_ = async () => { setLoading(true); const r = await fetch("/api/admin/clients"); setClients(await r.json()); setLoading(false); };
  useEffect(() => { fetch_(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setShowForm(true); };
  const openEdit = (c: Client) => { setEditing(c); setForm({ name: c.name, company: c.company, email: c.email, phone: c.phone ?? "", service: c.service, status: c.status, notes: c.notes ?? "" }); setShowForm(true); };

  const save = async () => {
    setSaving(true);
    const method = editing ? "PUT" : "POST";
    const body = editing ? { ...form, id: editing.id } : form;
    await fetch("/api/admin/clients", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaving(false); setShowForm(false); fetch_();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this client?")) return;
    await fetch("/api/admin/clients", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetch_();
  };

  const statusColor = (s: string) => s === "active" ? "bg-teal/15 text-teal" : s === "prospect" ? "bg-coral/15 text-coral" : "bg-white/5 text-blue-grey";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-white font-black text-2xl uppercase">Clients</h1><p className="text-blue-grey text-sm">{clients.length} clients in database</p></div>
        <button onClick={openNew} className="flex items-center gap-2 bg-teal text-navy font-bold px-4 py-2.5 rounded-lg text-sm hover:bg-teal/90 transition-all"><Plus size={16} /> Add Client</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={24} className="animate-spin text-teal" /></div>
      ) : clients.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center text-blue-grey">No clients yet.</div>
      ) : (
        <div className="glass rounded-xl overflow-x-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="border-b border-white/5 text-left">
                {["Name", "Company", "Service", "Status", "Actions"].map(h => (
                  <th key={h} className="px-4 py-3 text-blue-grey font-semibold text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {clients.map((c) => (
                <tr key={c.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3"><div className="text-white font-medium">{c.name}</div><div className="text-blue-grey text-xs">{c.email}</div></td>
                  <td className="px-4 py-3 text-blue-grey">{c.company}</td>
                  <td className="px-4 py-3 text-blue-grey">{c.service}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${statusColor(c.status)}`}>{c.status}</span></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><button onClick={() => openEdit(c)} className="p-1.5 text-blue-grey hover:text-teal transition-colors"><Pencil size={15} /></button><button onClick={() => del(c.id)} className="p-1.5 text-blue-grey hover:text-coral transition-colors"><Trash2 size={15} /></button></div></td>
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
              <h2 className="text-white font-bold text-lg mb-5">{editing ? "Edit Client" : "Add Client"}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[{ label: "Full Name", key: "name" }, { label: "Company", key: "company" }, { label: "Email", key: "email" }, { label: "Phone", key: "phone" }].map(f => (
                  <div key={f.key}><label className="text-xs text-blue-grey mb-1 block">{f.label}</label><input className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form[f.key as keyof typeof form]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} /></div>
                ))}
                <div><label className="text-xs text-blue-grey mb-1 block">Service</label><select className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>{SERVICES.map(s => <option key={s}>{s}</option>)}</select></div>
                <div><label className="text-xs text-blue-grey mb-1 block">Status</label><select className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></div>
                <div className="sm:col-span-2"><label className="text-xs text-blue-grey mb-1 block">Notes</label><textarea className="w-full bg-navy border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal resize-none" rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={save} disabled={saving} className="flex items-center gap-2 bg-teal text-navy font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-teal/90 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : null}{saving ? "Saving..." : "Save Client"}</button>
                <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-lg text-sm text-blue-grey border border-white/10 hover:border-white/20">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
