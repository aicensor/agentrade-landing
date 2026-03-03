"use client";

import { motion } from "framer-motion";

const exchanges = [
  "Binance",
  "Bybit",
  "Hyperliquid",
  "OKX",
  "Kraken",
  "KuCoin",
  "Coinbase",
  "Interactive Brokers",
];

const technologies = [
  "Python",
  "ccxt",
  "TradingView",
  "Pine Script",
  "Telegram API",
  "MetaTrader",
  "Node.js",
  "Docker",
];

function TechBadge({ name, accent }: { name: string; accent?: boolean }) {
  return (
    <div
      className={`px-5 py-3 rounded-lg border text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
        accent
          ? "bg-accent/5 border-accent/20 text-accent hover:border-accent/40"
          : "bg-card border-card-border text-muted hover:text-foreground hover:border-accent/20"
      }`}
    >
      {name}
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Powered By <span className="gradient-text">Modern Tech</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            We support 100+ exchanges through ccxt and build with
            battle-tested, production-grade tools.
          </p>
        </motion.div>

        <div className="space-y-12">
          <div>
            <h3 className="text-sm font-mono text-accent mb-4 text-center uppercase tracking-wider">
              Supported Exchanges
            </h3>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {exchanges.map((name) => (
                <TechBadge key={name} name={name} accent />
              ))}
            </motion.div>
          </div>

          <div>
            <h3 className="text-sm font-mono text-accent-blue mb-4 text-center uppercase tracking-wider">
              Technology Stack
            </h3>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {technologies.map((name) => (
                <TechBadge key={name} name={name} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
