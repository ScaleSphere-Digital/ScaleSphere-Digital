import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Star } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTA";

const caseStudies: Record<string, {
  title: string; category: string; challenge: string; solution: string;
  results: string[]; testimonial: { quote: string; name: string; company: string };
}> = {
  "mitchell-solicitors": {
    title: "Mitchell & Co Solicitors",
    category: "Web",
    challenge: "Mitchell & Co had an outdated website built in 2014 that failed to reflect their premium positioning or convert professional enquiries. Bounce rates were over 80% and organic search traffic had been declining year-on-year.",
    solution: "We redesigned the website from scratch with a professional, conversion-focused design. A full technical and content SEO overhaul followed, alongside a Google Business optimisation campaign targeting high-intent local searches.",
    results: ["+140% client enquiries in 90 days", "Page 1 rankings for 18 target keywords", "62% reduction in bounce rate", "3.2x increase in session duration", "Featured snippet for 4 practice area terms"],
    testimonial: { quote: "ScaleSphere transformed our online presence completely. Within 3 months we saw a 140% increase in enquiries. They genuinely care about results.", name: "Sarah Mitchell", company: "Mitchell & Co Solicitors" },
  },
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudies[params.slug];
  return {
    title: study ? `${study.title} Case Study` : "Case Study",
    description: study?.challenge ?? "ScaleSphere Digital client case study.",
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug];

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="text-white font-bold text-2xl mb-4">Case study not found</h1>
          <Link href="/work"><Button variant="primary">Back to Work</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-16 px-4 bg-navy">
        <div className="max-w-4xl mx-auto">
          <Link href="/work" className="inline-flex items-center gap-2 text-blue-grey hover:text-teal text-sm mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Work
          </Link>
          <Badge variant="teal" className="mb-4">{study.category}</Badge>
          <h1 className="text-white font-black text-3xl md:text-5xl mb-6">{study.title}</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-teal font-semibold text-sm uppercase tracking-widest mb-3">The Challenge</h2>
                <p className="text-blue-grey leading-relaxed">{study.challenge}</p>
              </div>
              <div>
                <h2 className="text-teal font-semibold text-sm uppercase tracking-widest mb-3">Our Solution</h2>
                <p className="text-blue-grey leading-relaxed">{study.solution}</p>
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-bold mb-4">Key Results</h2>
              <ul className="space-y-3">
                {study.results.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <TrendingUp size={16} className="text-teal mt-0.5 flex-shrink-0" />
                    <span className="text-white text-sm">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 glass rounded-2xl p-8 border-l-4 border-teal">
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map((s) => <Star key={s} size={14} className="fill-teal text-teal" />)}
            </div>
            <blockquote className="text-white text-lg font-medium mb-4">"{study.testimonial.quote}"</blockquote>
            <div className="text-white font-bold text-sm">{study.testimonial.name}</div>
            <div className="text-blue-grey text-xs">{study.testimonial.company}</div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
