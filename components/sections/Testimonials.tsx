"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Section from "@/components/layout/Section";
import { fadeUp } from "@/lib/variants";

export default function Testimonials() {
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

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass rounded-2xl px-10 py-12 border border-teal/10"
        >
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={20} className="text-white/10" />
            ))}
          </div>
          <p className="text-blue-grey text-lg italic">
            Client testimonials coming soon.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
