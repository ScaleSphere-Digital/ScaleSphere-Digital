import { motion } from "framer-motion";
import Link from "next/link";
import prisma from "@/lib/prisma";
import Section from "@/components/layout/Section";
import GridBackground from "@/components/decorative/GridBackground";
import CTASection from "@/components/sections/CTA";

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const items = await prisma.portfolio.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Case Studies</span>
          <h1 className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            Proof We <span className="text-gradient-teal">Deliver Results</span>
          </h1>
          <p className="text-blue-grey text-lg mt-4 max-w-2xl mx-auto">
            Real businesses, real challenges, real outcomes. Here&apos;s a selection of the results we&apos;ve achieved for our clients.
          </p>
        </div>
      </section>

      <Section className="bg-navy">
        <div className="max-w-7xl mx-auto">
          {items.length === 0 ? (
            <div className="glass rounded-2xl px-10 py-16 border border-teal/10 text-center">
              <p className="text-blue-grey text-lg italic">Case studies coming soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => {
                const results = item.results.split(",").map((r) => r.trim()).filter(Boolean);
                const tags = item.tags.split(",").map((t) => t.trim()).filter(Boolean);
                return (
                  <div key={item.id} className="glass rounded-2xl overflow-hidden border border-transparent hover:border-teal/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(30,207,196,0.1)] flex flex-col">
                    {/* Card header */}
                    <div className="h-40 bg-teal/5 flex items-center justify-center relative">
                      <span className="text-teal/20 font-black text-6xl uppercase select-none">
                        {item.client.charAt(0)}
                      </span>
                      <div className="absolute bottom-3 right-3">
                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-teal/15 text-teal border border-teal/20">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-blue-grey text-xs mb-1 font-medium">{item.client}</p>
                      <p className="text-blue-grey text-sm mb-4 flex-1">{item.challenge}</p>

                      {/* Tags */}
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {tags.map((tag) => (
                            <span key={tag} className="text-xs bg-white/5 text-blue-grey px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Results */}
                      {results.length > 0 && (
                        <div className="border-t border-white/5 pt-4 grid grid-cols-3 gap-2">
                          {results.slice(0, 3).map((r) => (
                            <div key={r} className="text-center">
                              <div className="text-xs font-bold text-teal">{r}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
