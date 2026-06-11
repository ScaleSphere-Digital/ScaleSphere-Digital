import Link from "next/link";
import { Clock, Calendar, Download, ArrowRight } from "lucide-react";
import prisma from "@/lib/prisma";
import Section from "@/components/layout/Section";
import Badge from "@/components/ui/Badge";
import GridBackground from "@/components/decorative/GridBackground";
import Button from "@/components/ui/Button";

export const dynamic = "force-dynamic";

const categoryColors: Record<string, "teal" | "coral" | "blue-grey"> = {
  "Website Tips": "teal",
  "SEO": "teal",
  "Cyber Security": "coral",
  "Social Media": "blue-grey",
  "Business Tech": "blue-grey",
};

const resources = [
  { title: "Website Launch Checklist", desc: "Everything you need to verify before going live — 47 essential checks.", icon: "🌐" },
  { title: "Cyber Security Checklist for SMBs", desc: "15 security measures every small business should have in place today.", icon: "🔒" },
  { title: "Local SEO Quick-Start Guide", desc: "Get your business ranking in local search within 30 days.", icon: "📍" },
];

function timeAgo(date: Date) {
  const d = new Date(date);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default async function BlogPage() {
  const posts = await prisma.newsPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center pt-24 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-navy" />
        <GridBackground className="opacity-40" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Insights</span>
          <h1 className="text-white font-black uppercase mt-3" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            Insights for <span className="text-gradient-teal">Growing Businesses</span>
          </h1>
          <p className="text-blue-grey text-lg mt-4 max-w-xl mx-auto">
            Practical advice on websites, SEO, social media, cyber security, and business technology — written for SMB owners, not tech experts.
          </p>
        </div>
      </section>

      {/* Posts */}
      <Section className="bg-navy-light">
        <div className="max-w-7xl mx-auto">
          {posts.length === 0 ? (
            <div className="glass rounded-2xl px-10 py-16 border border-teal/10 text-center">
              <p className="text-blue-grey text-lg italic">No articles published yet — check back soon.</p>
            </div>
          ) : (
            <>
              {/* Featured post */}
              {featured && (
                <div className="mb-10">
                  <h2 className="text-white font-bold text-xl mb-4">Featured Article</h2>
                  <div className="glass rounded-2xl p-8 md:p-10 border border-teal/20">
                    <div className="flex flex-wrap gap-3 mb-4">
                      <Badge variant={categoryColors[featured.category] ?? "teal"}>{featured.category}</Badge>
                      <span className="text-blue-grey text-sm flex items-center gap-1">
                        <Calendar size={13} />{timeAgo(featured.createdAt)}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-2xl md:text-3xl mb-3">{featured.title}</h3>
                    <p className="text-blue-grey leading-relaxed mb-6 max-w-3xl">{featured.excerpt}</p>
                    <p className="text-blue-grey text-sm leading-relaxed mb-6 max-w-3xl line-clamp-3">{featured.content}</p>
                    <span className="inline-flex items-center gap-2 text-teal font-semibold text-sm">
                      Read Article <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              )}

              {/* Grid */}
              {rest.length > 0 && (
                <>
                  <h2 className="text-white font-bold text-xl mb-6">Latest Articles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rest.map((post) => (
                      <article
                        key={post.id}
                        className="glass rounded-2xl p-6 flex flex-col hover:border-teal/20 border border-transparent transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="flex items-center gap-2 mb-4">
                          <Badge variant={categoryColors[post.category] ?? "teal"}>{post.category}</Badge>
                        </div>
                        <h3 className="text-white font-bold mb-2 leading-snug">{post.title}</h3>
                        <p className="text-blue-grey text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                        <div className="flex items-center gap-3 text-xs text-blue-grey">
                          <span className="flex items-center gap-1">
                            <Calendar size={11} />{timeAgo(post.createdAt)}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </Section>

      {/* Downloadable Resources */}
      <Section className="bg-navy-mid">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-teal text-xs font-semibold tracking-[0.25em] uppercase">Free Resources</span>
            <h2 className="text-white font-bold text-2xl md:text-3xl mt-3">Downloadable Guides</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((r) => (
              <div key={r.title} className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl mb-4">{r.icon}</div>
                <h3 className="text-white font-bold mb-2">{r.title}</h3>
                <p className="text-blue-grey text-sm mb-5">{r.desc}</p>
                <Button variant="secondary" size="sm" className="w-full justify-center gap-2">
                  <Download size={14} /> Download Free
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
