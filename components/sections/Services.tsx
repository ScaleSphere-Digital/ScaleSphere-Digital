"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe, Search, Share2, ShieldCheck, Monitor, Palette,
  ArrowRight,
} from "lucide-react";
import Section from "@/components/layout/Section";
import { fadeUp, staggerContainer } from "@/lib/variants";

const services = [
  {
    icon: Globe,
    title: "Web Design & Development",
    desc: "Stunning, high-performance websites that convert visitors into customers.",
    href: "/services/web-design",
    large: true,
  },
  {
    icon: Search,
    title: "Search Engine Optimisation",
    desc: "Get found by the right people at the right time — locally and nationally.",
    href: "/services/seo",
    large: true,
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "Consistent, engaging content that builds your brand and community.",
    href: "/services/social-media",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    desc: "Protect your business and customer data from modern threats.",
    href: "/services/cyber-security",
  },
  {
    icon: Monitor,
    title: "IT Support",
    desc: "Smart technology solutions that keep your business running smoothly.",
    href: "/services/it-support",
  },
  {
    icon: Palette,
    title: "Branding",
    desc: "A brand identity that commands attention and builds lasting trust.",
    href: "/services/branding",
  },
];

export default function ServicesSection() {
  return (
    <Section className="bg-navy">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">
            What We Do
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-white font-bold text-3xl md:text-5xl mt-3">
            Services Built for Growth
          </motion.h2>
          <motion.p variants={fadeUp} className="text-blue-grey mt-4 max-w-2xl mx-auto">
            Every service is designed to work together — one agency, one strategy, unstoppable results.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.href}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={svc.large ? "lg:col-span-1" : ""}
              >
                <Link href={svc.href} className="group block h-full">
                  <div className="glass rounded-2xl p-8 h-full flex flex-col border border-transparent transition-all duration-300 group-hover:border-teal/30 group-hover:shadow-[0_0_40px_rgba(30,207,196,0.1)] group-hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center mb-5 transition-colors group-hover:bg-teal/20">
                      <Icon size={24} className="text-teal" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{svc.title}</h3>
                    <p className="text-blue-grey text-sm flex-1 leading-relaxed">{svc.desc}</p>
                    <div className="mt-6 flex items-center gap-2 text-teal text-sm font-semibold">
                      Learn more
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
