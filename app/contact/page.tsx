"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/variants";

const services = ["Web Design", "SEO", "Social Media", "Cyber Security", "IT Support", "Branding", "Packages / Retainer", "Other"];
const budgets = ["Under £500", "£500–£1,500", "£1,500–£5,000", "£5,000+", "Monthly Retainer"];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  const toggle = (s: string) =>
    setSelected((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <>
      <section className="relative min-h-[40vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Get in Touch</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}>
            Let's <span className="text-gradient-teal">Start a Conversation</span>
          </motion.h1>
        </motion.div>
      </section>

      <Section className="bg-navy-light">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-white font-bold text-2xl mb-6">Talk to a Real Person</motion.h2>
            <motion.p variants={fadeUp} className="text-blue-grey leading-relaxed mb-8">
              No automated responses, no sales scripts. Just an honest conversation about your business and how we might be able to help. We respond to all enquiries within 1 business day.
            </motion.p>

            <motion.div variants={fadeUp} className="space-y-4 mb-8">
              {[
                { icon: Mail, label: "ScaleSphere.d@gmail.com", href: "mailto:ScaleSphere.d@gmail.com" },
                { icon: MapPin, label: "London, United Kingdom", href: null },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                      <Icon size={18} className="text-teal" />
                    </div>
                    {item.href ? (
                      <a href={item.href} className="text-blue-grey hover:text-teal transition-colors">{item.label}</a>
                    ) : (
                      <span className="text-blue-grey">{item.label}</span>
                    )}
                  </div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="flex gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/scalesphere-digital/" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded-lg glass flex items-center justify-center text-blue-grey hover:text-teal hover:border-teal/30 transition-colors text-xs font-semibold gap-1">
                  {s.label} <ExternalLink size={10} />
                </a>
              ))}
            </motion.div>

            {/* Map placeholder */}
            <motion.div variants={fadeUp} className="mt-8 rounded-2xl overflow-hidden h-48 bg-navy-mid flex items-center justify-center border border-white/5">
              <div className="text-center">
                <MapPin size={32} className="text-teal/40 mx-auto mb-2" />
                <span className="text-blue-grey text-sm">London, United Kingdom</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <div>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle2 size={64} className="text-teal mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-blue-grey">We'll be in touch within 1 business day. In the meantime, feel free to explore our services.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Full Name", key: "name", type: "text" },
                      { label: "Company", key: "company", type: "text" },
                      { label: "Email Address", key: "email", type: "email" },
                      { label: "Phone Number", key: "phone", type: "tel" },
                    ].map((f) => (
                      <div key={f.key} className="relative">
                        <label htmlFor={f.key} className="block text-xs text-blue-grey mb-1">{f.label}{f.key !== "company" && f.key !== "phone" ? " *" : ""}</label>
                        <input
                          id={f.key}
                          type={f.type}
                          value={form[f.key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          className={`w-full bg-navy-mid border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-teal transition-colors ${errors[f.key] ? "border-coral" : "border-white/10 hover:border-white/20"}`}
                        />
                        {errors[f.key] && <p className="text-coral text-xs mt-1">{errors[f.key]}</p>}
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs text-blue-grey mb-2">Services Interested In</label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggle(s)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${selected.includes(s) ? "bg-teal text-navy border-teal" : "border-white/10 text-blue-grey hover:border-teal/40"}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-blue-grey mb-2">Budget Range</label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${budget === b ? "bg-teal/20 text-teal border-teal/40" : "border-white/10 text-blue-grey hover:border-teal/20"}`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs text-blue-grey mb-1">Message *</label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your business and what you're looking to achieve..."
                      className={`w-full bg-navy-mid border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-teal transition-colors resize-none ${errors.message ? "border-coral" : "border-white/10 hover:border-white/20"}`}
                    />
                    {errors.message && <p className="text-coral text-xs mt-1">{errors.message}</p>}
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
                    Send Message
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Section>
    </>
  );
}
