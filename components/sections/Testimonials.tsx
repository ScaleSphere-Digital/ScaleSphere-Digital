"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Section from "@/components/layout/Section";
import { fadeUp } from "@/lib/variants";

const testimonials = [
  {
    quote:
      "ScaleSphere transformed our online presence completely. Within 3 months of launching our new website, we saw a 140% increase in enquiries. They genuinely care about results.",
    name: "Sarah Mitchell",
    company: "Mitchell & Co Solicitors",
    stars: 5,
  },
  {
    quote:
      "The SEO work they did for our restaurant group has been game-changing. We now rank #1 for our key local terms and our bookings have never been higher. Professional team, real results.",
    name: "James Okafor",
    company: "The Urban Kitchen Group",
    stars: 5,
  },
  {
    quote:
      "As a small accountancy practice, we couldn't afford to hire a full marketing team. ScaleSphere gives us the full package at a fraction of the cost — and they actually deliver.",
    name: "Rachel Davies",
    company: "Davies Accountancy",
    stars: 5,
  },
  {
    quote:
      "The cybersecurity audit they carried out found three critical vulnerabilities we didn't know existed. Their quick action potentially saved us from a devastating data breach.",
    name: "Tom Brennan",
    company: "Brennan Manufacturing Ltd",
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <Section className="bg-navy-mid overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-teal text-xs font-semibold tracking-[0.25em] uppercase"
        >
          Client Stories
        </motion.span>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-white font-bold text-3xl md:text-5xl mt-3 mb-12"
        >
          What Our Clients Say
        </motion.h2>

        <div className="relative">
          {/* Large decorative quote */}
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-teal/10 font-black leading-none select-none" style={{ fontSize: "10rem" }} aria-hidden>
            "
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative z-10"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                  <Star key={i} size={18} className="fill-teal text-teal" />
                ))}
              </div>

              <blockquote className="text-white text-xl md:text-2xl font-medium leading-relaxed mb-8">
                "{testimonials[current].quote}"
              </blockquote>

              <div>
                <div className="text-white font-bold">{testimonials[current].name}</div>
                <div className="text-blue-grey text-sm">{testimonials[current].company}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-blue-grey hover:border-teal hover:text-teal transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-200 ${
                    i === current ? "w-6 h-2 bg-teal" : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-blue-grey hover:border-teal hover:text-teal transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
