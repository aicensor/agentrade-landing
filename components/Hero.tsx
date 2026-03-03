"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const words = [
  "Binance",
  "Bybit",
  "Hyperliquid",
  "OKX",
  "Kraken",
  "Any Exchange",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.slice(0, text.length + 1));
          if (text === currentWord) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(currentWord.slice(0, text.length - 1));
          if (text === "") {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Background chart SVG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <svg viewBox="0 0 800 400" className="w-full max-w-4xl">
          <polyline
            className="animate-chart-draw"
            fill="none"
            stroke="#00ff88"
            strokeWidth="2"
            points="0,300 50,280 100,290 150,250 200,260 250,200 300,220 350,180 400,190 450,150 500,170 550,120 600,140 650,100 700,110 750,80 800,60"
          />
        </svg>
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-card border border-card-border rounded-full text-sm text-muted mb-8">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Now accepting new projects
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
            Your Trading Strategy.
            <br />
            <span className="gradient-text">Automated.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-4">
            We build custom trading bots that execute your strategy 24/7 —
            across any exchange, any market.
          </p>

          {/* Typing effect */}
          <div className="h-8 mb-10">
            <span className="font-mono text-accent text-lg">
              {">"} Deploying to{" "}
              <span className="text-foreground">{text}</span>
              <span className="typing-cursor" />
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-background font-semibold rounded-lg glow-green glow-green-hover transition-all duration-300 text-lg"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-card-border text-muted hover:text-foreground hover:border-accent/30 rounded-lg transition-all duration-300 text-lg"
            >
              <Play className="w-5 h-5" />
              See Our Work
            </a>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            { value: "100+", label: "Exchanges Supported" },
            { value: "24/7", label: "Bot Uptime" },
            { value: "<50ms", label: "Execution Speed" },
            { value: "Python", label: "Built With" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent font-mono">
                {stat.value}
              </div>
              <div className="text-sm text-muted-dark mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
