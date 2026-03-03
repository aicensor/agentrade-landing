"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to Automate{" "}
            <span className="gradient-text">Your Edge?</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Tell us about your strategy and we&apos;ll build the system to
            execute it.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-5 gap-8"
        >
          {/* Contact info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-card border border-card-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@agentrade.dev"
                  className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">hello@agentrade.dev</span>
                </a>
                <a
                  href="https://t.me/agentrade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">@agentrade on Telegram</span>
                </a>
              </div>
            </div>

            <div className="bg-card border border-card-border rounded-xl p-6">
              <div className="font-mono text-xs text-muted-dark space-y-1">
                <div>
                  <span className="text-accent">$</span> response_time
                </div>
                <div className="text-accent">&gt; Usually within 24 hours</div>
                <div className="mt-3">
                  <span className="text-accent">$</span> timezone_coverage
                </div>
                <div className="text-accent">
                  &gt; Asia + EU + US sessions
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-3">
            {submitted ? (
              <div className="bg-card border border-accent/20 rounded-xl p-8 text-center">
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                <p className="text-muted text-sm">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-card border border-card-border rounded-xl p-6 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 bg-background border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-dark focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 bg-background border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-dark focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    Exchange / Market
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Binance, Bybit, Forex, Crypto"
                    className="w-full px-4 py-2.5 bg-background border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-dark focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    Tell us about your strategy
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your trading strategy, indicators, rules, and what you want automated..."
                    className="w-full px-4 py-2.5 bg-background border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-dark focus:outline-none focus:border-accent/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-background font-semibold rounded-lg glow-green glow-green-hover transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
