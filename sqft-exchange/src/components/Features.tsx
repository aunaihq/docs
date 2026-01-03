"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Wallet,
  PieChart,
  Shield,
  Globe2,
  Banknote,
  TrendingUp,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Premium Properties",
    description:
      "Access institutional-grade real estate investments usually reserved for the wealthy. We handpick properties in high-growth markets.",
    color: "bg-blue-500",
  },
  {
    icon: Wallet,
    title: "Low Minimum Investment",
    description:
      "Start building your real estate portfolio with as little as $100. Diversify across multiple properties easily.",
    color: "bg-teal-500",
  },
  {
    icon: PieChart,
    title: "Monthly Dividends",
    description:
      "Receive your share of rental income deposited directly to your account every month. True passive income.",
    color: "bg-purple-500",
  },
  {
    icon: Shield,
    title: "SEC Regulated",
    description:
      "Your investments are held in regulated structures with full transparency. Every property is vetted by our expert team.",
    color: "bg-green-500",
  },
  {
    icon: Globe2,
    title: "Global Portfolio",
    description:
      "Invest in properties across major cities worldwide. Dubai, London, Miami, Singapore — diversify globally.",
    color: "bg-orange-500",
  },
  {
    icon: Banknote,
    title: "No Hidden Fees",
    description:
      "Transparent fee structure with no surprises. What you see is what you get — we believe in honest pricing.",
    color: "bg-pink-500",
  },
  {
    icon: TrendingUp,
    title: "Capital Appreciation",
    description:
      "Benefit from property value growth over time. Sell your shares on our secondary market when you're ready.",
    color: "bg-indigo-500",
  },
  {
    icon: Clock,
    title: "Hassle-Free Investing",
    description:
      "No tenant calls, no maintenance headaches. We handle everything — you just collect your returns.",
    color: "bg-red-500",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-[#0066FF] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Why Choose SQFT Exchange
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real Estate Investing,
            <span className="gradient-text block">Reimagined</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We&apos;ve removed all the barriers that kept everyday investors out of
            real estate. Now anyone can build wealth through property ownership.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="/signup"
            className="inline-flex items-center justify-center bg-[#0066FF] hover:bg-[#0052CC] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30"
          >
            Start Your Portfolio Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
