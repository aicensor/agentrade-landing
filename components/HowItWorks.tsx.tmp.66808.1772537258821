"use client";

import { motion } from "framer-motion";
import { MessageSquare, Code2, TestTube, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Share Your Strategy",
    description: "Tell us your trading rules, indicators, and logic",
  },
  {
    icon: Code2,
    step: "02",
    title: "We Build & Backtest",
    description: "We code your bot and validate it against historical data",
  },
  {
    icon: TestTube,
    step: "03",
    title: "Paper Trade",
    description: "Test with simulated money before going live",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Go Live",
    description: "Deploy to your exchange with full monitoring and alerts",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From idea to live trading in 4 simple steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-accent/20 via-accent/40 to-accent/20" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 mx-auto bg-background border border-card-border rounded-full flex items-center justify-center mb-4 relative z-10">
                <step.icon className="w-7 h-7 text-accent" />
              </div>
              <div className="text-accent font-mono text-sm mb-2">
                {step.step}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-muted text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
