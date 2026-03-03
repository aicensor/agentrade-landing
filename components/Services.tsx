"use client";

import { motion } from "framer-motion";
import { Bot, BarChart3, Zap, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Trading Bots",
    description:
      "Custom bots for Binance, Bybit, Hyperliquid, and 100+ exchanges. From grid trading to ML-powered strategies.",
  },
  {
    icon: BarChart3,
    title: "Strategy Backtesting",
    description:
      "Validate your strategy against historical data before risking real capital. Full equity curves, drawdown analysis.",
  },
  {
    icon: Zap,
    title: "Signal Automation",
    description:
      "Connect Telegram signals, TradingView alerts, or custom indicators directly to exchange execution.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Management",
    description:
      "Kill switches, position sizing, drawdown limits, paper trading. Built into every system we deliver.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What We <span className="gradient-text">Build</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From simple signal bots to complex multi-exchange systems — we build
            the infrastructure that lets your strategy run on autopilot.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-card-border rounded-xl p-6 glow-border transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
