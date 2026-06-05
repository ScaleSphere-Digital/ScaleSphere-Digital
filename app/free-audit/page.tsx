"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Search, ShieldCheck, Eye, CheckCircle2, Clock, FileText, Star } from "lucide-react";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const auditTypes = [
  { id: "website", icon: Globe, title: "Free Website Audit", desc: "Performance, UX, conversion rate optimisation, and technical health review." },
  { id: "seo", icon: Search, title: "Free SEO Audit", desc: "Rankings analysis, keyword opportunities, technical SEO issues, and competitor benchmarking." },
  { id: "security", icon: ShieldCheck, title: "Free Security Check", desc: "Vulnerability scan, SSL check, exposed data review, and basic security assessment." },
  { id: "digital", icon: Eye, title: "Free Digital Presence Review", desc: "Full review of your online visibility across search, social, and directories." },
];

export default function FreeAuditPage() {
  const [selectedAudit, setSelectedAudit] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", url: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!selectedAudit) e.audit = "Please select an audit type";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(232,69,90,0.08) 0%, transparent 70%)" }} aria-hidden />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-coral text-xs font-semibold tracking-[0.25em] uppercase">Limited Availability</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3 leading-tight" style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}>
            Get Your Free <span className="text-coral">Digital Audit</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-4 max-w-2xl mx-auto">
            Uncover exactly what's holding your business back online — with a detailed audit delivered within 5 business days, completely free.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
            {[
              { icon: Clock, label: "5-day turnaround" },
              { icon: FileText, label: "Detailed written report" },
              { icon: Star, label: "No obligation" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-blue-grey">
                <Icon size={16} className="text-teal" />
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Audit type selection + form */}
      <Section className="bg-navy-light">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-6">Select Your Audit Type</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {auditTypes.map((audit) => {
              const Icon = audit.icon;
              return (
                <motion.button
                  key={audit.id}
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  onClick={() => setSelectedAudit(audit.id)}
                  className={`glass rounded-2xl p-5 text-left transition-all duration-300 border ${
                    selectedAudit === audit.id
                      ? "border-teal shadow-[0_0_30px_rgba(30,207,196,0.2)] bg-teal/5"
                      : "border-transparent hover:border-teal/20"
                  }`}
                >
                  <Icon size={24} className={selectedAudit === audit.id ? "text-teal mb-3" : "text-blue-grey mb-3"} />
                  <h3 className={`font-bold text-sm mb-1 ${selectedAudit === audit.id ? "text-teal" : "text-white"}`}>{audit.title}</h3>
                  <p className="text-blue-grey text-xs leading-relaxed">{audit.desc}</p>
                  {selectedAudit === audit.id && <div className="mt-3 w-4 h-4 rounded-full bg-teal flex items-center justify-center ml-auto"><CheckCircle2 size={10} className="text-navy" /></div>}
                </motion.button>
              );
            })}
          </div>
          {errors.audit && <p className="text-coral text-sm mb-4">{errors.audit}</p>}

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={(e) => { e.preventDefault(); if (validate()) setSubmitted(true); }}
                className="glass rounded-2xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {[
                  { label: "Full Name *", key: "name", type: "text" },
                  { label: "Company Name", key: "company", type: "text" },
                  { label: "Website URL", key: "url", type: "url" },
                  { label: "Email Address *", key: "email", type: "email" },
                  { label: "Phone Number", key: "phone", type: "tel" },
                ].map((f) => (
                  <div key={f.key}>
                    <label htmlFor={`audit-${f.key}`} className="block text-xs text-blue-grey mb-1">{f.label}</label>
                    <input
                      id={`audit-${f.key}`}
                      type={f.type}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className={`w-full bg-navy-mid border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-teal transition-colors ${errors[f.key] ? "border-coral" : "border-white/10"}`}
                    />
                    {errors[f.key] && <p className="text-coral text-xs mt-1">{errors[f.key]}</p>}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <Button type="submit" variant="coral" size="lg" className="w-full justify-center coral-glow">
                    Request My Free Audit
                  </Button>
                  <p className="text-blue-grey text-xs text-center mt-3">No spam, no obligation. Just your free report.</p>
                </div>
              </motion.form>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-12 text-center">
                <CheckCircle2 size={56} className="text-teal mx-auto mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">Audit Request Received!</h3>
                <p className="text-blue-grey">We'll have your detailed audit report ready within 5 business days and will send it directly to your inbox.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Section>
    </>
  );
}
