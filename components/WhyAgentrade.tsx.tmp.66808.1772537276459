"use client";

import { motion } from "framer-motion";
import { Layers, Globe, Lock } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "Reusable Framework",
    description:
      "Our proprietary framework means faster delivery and battle-tested components. Your bot ships in days, not months.",
  },
  {
    icon: Globe,
    title: "24/7 Coverage",
    description:
      "We monitor and support during Asian, European, and US market sessions. Your bot never runs unsupervised.",
  },
  {
    icon: Lock,
    title: "Security First",
    description:
      "Encrypted API keys, isolated environments, no withdrawal permissions. Your funds stay under your control.",
  },
];

export default function WhyAgentrade() {
  return (
    <section id="why" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why <span className="gradient-text">Agentrade</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            We&apos;re not just coders — we&apos;re traders who code.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-background border border-card-border rounded-xl p-8 glow-border transition-all duration-300 hover:-translate-y-1 text-center"
            >
              <div className="w-14 h-14 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                <reason.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
