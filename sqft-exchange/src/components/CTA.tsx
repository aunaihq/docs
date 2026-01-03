"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const benefits = [
  "Start investing from just $100",
  "Earn monthly rental dividends",
  "No landlord hassles",
  "SEC regulated platform",
];

export default function CTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[3rem] overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00D4AA]/20 rounded-full blur-3xl" />
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Start Building Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#00D4AA]">
                    Real Estate Empire
                  </span>
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Join thousands of investors earning passive income through
                  fractional real estate ownership. Your first property awaits.
                </p>

                {/* Benefits List */}
                <ul className="space-y-4 mb-10">
                  {benefits.map((benefit, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center text-gray-300"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#00D4AA] mr-3 flex-shrink-0" />
                      {benefit}
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center bg-[#0066FF] hover:bg-[#0052CC] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30 group"
                  >
                    Create Free Account
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/properties"
                    className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 border border-white/20"
                  >
                    Browse Properties
                  </Link>
                </div>
              </div>

              {/* Right Content - Stats Card */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                  <div className="text-center mb-8">
                    <div className="text-sm text-gray-400 mb-2">
                      Average Portfolio Performance
                    </div>
                    <div className="text-5xl font-bold text-white mb-1">
                      +8.2%
                    </div>
                    <div className="text-[#00D4AA]">Annual Return</div>
                  </div>

                  {/* Mini Chart */}
                  <div className="h-32 flex items-end justify-between gap-2 mb-8">
                    {[40, 55, 45, 65, 50, 75, 60, 80, 70, 90, 75, 95].map(
                      (height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                          className="flex-1 bg-gradient-to-t from-[#0066FF] to-[#00D4AA] rounded-t-sm"
                        />
                      )
                    )}
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-white">$50M+</div>
                      <div className="text-xs text-gray-400">Total Funded</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">15K+</div>
                      <div className="text-xs text-gray-400">Investors</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">25+</div>
                      <div className="text-xs text-gray-400">Properties</div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-6 -right-6 bg-[#00D4AA] text-gray-900 px-4 py-2 rounded-full font-semibold text-sm shadow-lg"
                >
                  100% Free to Join
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
