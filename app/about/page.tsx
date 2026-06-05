"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Users, Briefcase, TrendingUp, Star } from "lucide-react";
import Section from "@/components/layout/Section";
import StatsBar from "@/components/sections/Stats";
import CTASection from "@/components/sections/CTA";
import GridBackground from "@/components/decorative/GridBackground";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const whyUs = [
  {
    icon: Briefcase,
    title: "One-Stop Digital Partner",
    desc: "From your website to your security — we cover every aspect of your digital presence so you never have to juggle multiple agencies.",
  },
  {
    icon: TrendingUp,
    title: "Affordable SME Pricing",
    desc: "Enterprise-quality work at prices that make sense for growing businesses. No hidden fees, no long lock-ins.",
  },
  {
    icon: Users,
    title: "Long-Term Support",
    desc: "We don't disappear after launch. Our retainer clients get dedicated ongoing support, monthly reporting, and proactive recommendations.",
  },
  {
    icon: CheckCircle2,
    title: "Security-First Approach",
    desc: "Every website and digital asset we build is hardened against threats from day one. Security is built in, not bolted on.",
  },
  {
    icon: Star,
    title: "Proven, Measurable Results",
    desc: "We track everything — traffic, leads, rankings, security posture — and share transparent reports so you always know what's working.",
  },
];

const team = [
  { name: "Alex Carter", role: "Founder & Strategy Director", bio: "10+ years building digital strategies for SMBs across the UK. Passionate about levelling the playing field for small businesses." },
  { name: "Priya Sharma", role: "Head of Web Development", bio: "Full-stack developer specialising in high-performance Next.js applications and conversion-optimised landing pages." },
  { name: "Marcus Williams", role: "SEO & Content Lead", bio: "Former agency lead with a track record of ranking competitive terms for local and national businesses." },
  { name: "Olivia Chen", role: "Cyber Security Consultant", bio: "Certified ethical hacker and security architect. Passionate about making enterprise-grade protection accessible to SMBs." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-50" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(30,207,196,0.1) 0%, transparent 60%)" }}
          aria-hidden
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto"
        >
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
            Who We Are
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-white font-black uppercase mt-3 leading-tight"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}
          >
            We Help Small Businesses{" "}
            <span className="text-gradient-teal">Compete at Scale</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg max-w-2xl mt-6 leading-relaxed">
            ScaleSphere Digital was founded with one mission: to give small and medium-sized businesses
            access to the same calibre of digital strategy that large corporations take for granted.
          </motion.p>
        </motion.div>
      </section>

      {/* Mission block */}
      <Section className="bg-navy-light">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border-l-4 border-teal pl-8 py-2"
          >
            <p className="text-white text-xl md:text-2xl font-medium leading-relaxed">
              "Every small business deserves a powerful digital presence. We exist to make that a reality — with honest advice, transparent pricing, and strategies that actually move the needle."
            </p>
            <p className="text-teal font-semibold mt-4">— Alex Carter, Founder</p>
          </motion.div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-navy">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
              Why ScaleSphere
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-white font-bold text-3xl md:text-4xl mt-3">
              What Sets Us Apart
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon size={20} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">{item.title}</h3>
                    <p className="text-blue-grey text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section className="bg-navy-mid">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
              The Team
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-white font-bold text-3xl md:text-4xl mt-3">
              The People Behind Your Growth
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, rotateY: 2 }}
                className="glass rounded-2xl overflow-hidden text-center"
              >
                <div className="bg-navy-mid h-48 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-teal/20 border-2 border-teal/30 flex items-center justify-center">
                    <span className="text-teal font-black text-2xl">{member.name[0]}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold">{member.name}</h3>
                  <p className="text-teal text-xs font-semibold tracking-wide mb-3">{member.role}</p>
                  <p className="text-blue-grey text-xs leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <StatsBar />
      <CTASection />
    </>
  );
}
