"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import GridBackground from "@/components/decorative/GridBackground";
import CTASection from "@/components/sections/CTA";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const filters = ["All", "Web", "SEO", "Social Media", "Security"];

const projects = [
  {
    slug: "mitchell-solicitors",
    title: "Mitchell & Co Solicitors",
    category: "Web",
    challenge: "Outdated website failing to convert professional enquiries.",
    solution: ["Web Design", "SEO", "Branding"],
    results: ["+140% enquiries", "Page 1 rankings", "62% bounce rate drop"],
    color: "teal",
  },
  {
    slug: "urban-kitchen",
    title: "The Urban Kitchen Group",
    category: "SEO",
    challenge: "Local restaurant group invisible in local search results.",
    solution: ["Local SEO", "Google Business", "Content"],
    results: ["#1 local rankings", "+85% organic traffic", "Fully booked weekends"],
    color: "teal",
  },
  {
    slug: "davies-accountancy",
    title: "Davies Accountancy",
    category: "Social Media",
    challenge: "No social presence despite excellent reputation and reviews.",
    solution: ["Social Media", "Content Creation", "Branding"],
    results: ["800 → 4,200 followers", "12x engagement", "22 new client referrals"],
    color: "teal",
  },
  {
    slug: "brennan-manufacturing",
    title: "Brennan Manufacturing Ltd",
    category: "Security",
    challenge: "Unknown critical vulnerabilities putting client data at risk.",
    solution: ["Security Audit", "Penetration Testing", "Staff Training"],
    results: ["3 critical CVEs fixed", "ISO 27001 roadmap", "Zero incidents since"],
    color: "coral",
  },
  {
    slug: "greenleaf-fitness",
    title: "Greenleaf Fitness Studio",
    category: "Web",
    challenge: "Needed an online booking system and brand refresh.",
    solution: ["Web Design", "Branding", "SEO"],
    results: ["+210% online bookings", "New brand identity", "Top 3 local SEO"],
    color: "teal",
  },
  {
    slug: "apex-financial",
    title: "Apex Financial Advisors",
    category: "SEO",
    challenge: "Competing against large IFAs in a saturated local market.",
    solution: ["Technical SEO", "Content Strategy", "Link Building"],
    results: ["34 page-1 keywords", "+160% organic leads", "£50k pipeline in 90 days"],
    color: "teal",
  },
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.category === activeFilter
  );

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Case Studies</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            Proof We <span className="text-gradient-teal">Deliver Results</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-4 max-w-2xl mx-auto">
            Real businesses, real challenges, real outcomes. Here's a selection of the results we've achieved for our clients.
          </motion.p>
        </motion.div>
      </section>

      {/* Filter + Grid */}
      <Section className="bg-navy">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-2 mb-10 justify-center">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === f
                    ? "bg-teal text-navy"
                    : "glass text-blue-grey hover:text-white hover:border-teal/30"
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.slug}
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.08 }}
                >
                  <Link href={`/work/${project.slug}`} className="group block">
                    <div className="glass rounded-2xl overflow-hidden border border-transparent group-hover:border-teal/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_40px_rgba(30,207,196,0.1)]">
                      {/* Mockup placeholder */}
                      <div className={`h-44 relative overflow-hidden flex items-center justify-center ${project.color === "coral" ? "bg-coral/10" : "bg-teal/5"}`}>
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                          <TrendingUp size={28} className={project.color === "coral" ? "text-coral" : "text-teal"} />
                        </div>
                        <div className="absolute bottom-3 right-3">
                          <Badge variant={project.color === "coral" ? "coral" : "teal"}>{project.category}</Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-white font-bold text-lg mb-1">{project.title}</h3>
                        <p className="text-blue-grey text-sm mb-4">{project.challenge}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.solution.map((tag) => (
                            <span key={tag} className="text-xs bg-white/5 text-blue-grey px-2 py-1 rounded">{tag}</span>
                          ))}
                        </div>
                        <div className="border-t border-white/5 pt-4 grid grid-cols-3 gap-2">
                          {project.results.map((r) => (
                            <div key={r} className="text-center">
                              <div className={`text-xs font-bold ${project.color === "coral" ? "text-coral" : "text-teal"}`}>{r}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
