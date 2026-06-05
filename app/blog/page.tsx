"use client";
import { motion } from "framer-motion";
import { Clock, Calendar, Download, ArrowRight } from "lucide-react";
import Link from "next/link";
import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import GridBackground from "@/components/decorative/GridBackground";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/variants";

const featured = {
  title: "The Small Business Website Checklist: 15 Things You Need Before You Launch",
  excerpt: "Launching a website without this checklist is like opening a shop without a sign, a till, or any stock. Here's everything you need to get right from day one.",
  category: "Website Tips",
  date: "2 June 2026",
  readTime: "8 min read",
  author: "Alex Carter",
};

const posts = [
  { title: "Local SEO in 2026: What's Changed and What Still Works", category: "SEO", date: "28 May 2026", readTime: "6 min", excerpt: "Google's local algorithm has evolved — here's how to stay on top of your local rankings." },
  { title: "5 Cyber Threats Small Businesses Face Right Now", category: "Cyber Security", date: "20 May 2026", readTime: "5 min", excerpt: "You don't have to be a Fortune 500 to be a target. Here's what attackers are exploiting right now." },
  { title: "How to Use Social Media Without Wasting Hours Every Week", category: "Social Media", date: "12 May 2026", readTime: "7 min", excerpt: "The frameworks and tools our social media team use to create content in batches and schedule it efficiently." },
  { title: "Should Your Small Business Be on TikTok?", category: "Social Media", date: "5 May 2026", readTime: "4 min", excerpt: "Honest advice on whether TikTok is worth your time based on your business type and audience." },
  { title: "Google Business Profile: The Most Underused Tool in Local Marketing", category: "SEO", date: "28 Apr 2026", readTime: "5 min", excerpt: "Most businesses set up their Google Business Profile and forget it. Here's how to make it work hard." },
  { title: "Why Your Website's Loading Speed Is Costing You Customers", category: "Website Tips", date: "20 Apr 2026", readTime: "6 min", excerpt: "Every second of load time costs conversions. Here's the data — and the fixes." },
];

const resources = [
  { title: "Website Launch Checklist", desc: "Everything you need to verify before going live — 47 essential checks.", icon: "🌐" },
  { title: "Cyber Security Checklist for SMBs", desc: "15 security measures every small business should have in place today.", icon: "🔒" },
  { title: "Local SEO Quick-Start Guide", desc: "Get your business ranking in local search within 30 days.", icon: "📍" },
];

const categoryColors: Record<string, "teal" | "coral" | "blue-grey"> = {
  "Website Tips": "teal",
  "SEO": "teal",
  "Cyber Security": "coral",
  "Social Media": "blue-grey",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.span variants={fadeUp} className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Insights</motion.span>
          <motion.h1 variants={fadeUp} className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            Insights for <span className="text-gradient-teal">Growing Businesses</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-blue-grey text-lg mt-4 max-w-xl mx-auto">
            Practical advice on websites, SEO, social media, cyber security, and business technology — written for SMB owners, not tech experts.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured post */}
      <Section className="bg-navy-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-6">Featured Article</h2>
          <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-2xl p-8 md:p-12 border border-teal/20">
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge variant="teal">{featured.category}</Badge>
              <span className="text-blue-grey text-sm flex items-center gap-1"><Calendar size={13} />{featured.date}</span>
              <span className="text-blue-grey text-sm flex items-center gap-1"><Clock size={13} />{featured.readTime}</span>
            </div>
            <h3 className="text-white font-bold text-2xl md:text-3xl mb-4">{featured.title}</h3>
            <p className="text-blue-grey leading-relaxed mb-6 max-w-3xl">{featured.excerpt}</p>
            <Button variant="primary" className="group">
              Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* Posts grid */}
      <Section className="bg-navy">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 flex flex-col hover:border-teal/20 border border-transparent transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant={categoryColors[post.category] ?? "teal"}>{post.category}</Badge>
                </div>
                <h3 className="text-white font-bold mb-2 leading-snug">{post.title}</h3>
                <p className="text-blue-grey text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-blue-grey">
                  <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Section>

      {/* Resources */}
      <Section className="bg-navy-mid">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Free Resources</span>
            <h2 className="text-white font-bold text-2xl md:text-3xl mt-3">Downloadable Guides</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <motion.div
                key={r.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-4">{r.icon}</div>
                <h3 className="text-white font-bold mb-2">{r.title}</h3>
                <p className="text-blue-grey text-sm mb-5">{r.desc}</p>
                <Button variant="secondary" size="sm" className="w-full justify-center gap-2">
                  <Download size={14} /> Download Free
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
