"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  UserPlus,
  Search,
  CreditCard,
  TrendingUp,
  Building2,
  PieChart,
  Shield,
  ArrowRight,
  CheckCircle2,
  Wallet,
  RefreshCcw,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Free Account",
    description: "Sign up in under 5 minutes with just your email. Complete a quick identity verification to meet regulatory requirements.",
    details: [
      "Email and basic info",
      "Identity verification (KYC)",
      "Link your bank account",
      "No credit check required",
    ],
    color: "from-blue-500 to-blue-600",
  },
  {
    number: "02",
    icon: Search,
    title: "Browse Properties",
    description: "Explore our curated selection of investment-grade properties. Each listing includes comprehensive financials and market analysis.",
    details: [
      "Detailed property reports",
      "Historical returns data",
      "Market analysis & projections",
      "Virtual property tours",
    ],
    color: "from-teal-500 to-teal-600",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Invest & Own Shares",
    description: "Choose your investment amount starting from $100. You'll receive actual shares in an SEC-registered offering.",
    details: [
      "Invest from $100 minimum",
      "Fractional share ownership",
      "SEC-registered securities",
      "Instant confirmation",
    ],
    color: "from-purple-500 to-purple-600",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Earn Returns",
    description: "Receive monthly rental dividends directly to your account. Track your portfolio performance and property appreciation in real-time.",
    details: [
      "Monthly dividend deposits",
      "Real-time portfolio tracking",
      "Property appreciation",
      "Reinvestment options",
    ],
    color: "from-orange-500 to-orange-600",
  },
];

const benefits = [
  {
    icon: Building2,
    title: "Real Property Ownership",
    description: "You own actual shares in real properties, not just a fund or REIT. Each property is held in its own LLC.",
  },
  {
    icon: PieChart,
    title: "Diversify Easily",
    description: "Spread your investment across multiple properties, locations, and property types with small amounts.",
  },
  {
    icon: Shield,
    title: "SEC Regulated",
    description: "All offerings are registered with the SEC. Your investments are protected by federal securities laws.",
  },
  {
    icon: Wallet,
    title: "Low Fees",
    description: "Transparent 1% annual management fee. No hidden charges, no surprise costs. Ever.",
  },
  {
    icon: RefreshCcw,
    title: "Secondary Market",
    description: "Need liquidity? Sell your shares on our secondary market to other investors.",
  },
  {
    icon: TrendingUp,
    title: "Professional Management",
    description: "Our expert team handles property management, tenant relations, and maintenance.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-50 via-blue-50 to-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Simple & Straightforward
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              How SQFT Exchange
              <span className="block gradient-text">Works</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Start earning passive income from real estate in just 4 simple steps. 
              No landlord duties, no hassles, just returns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl text-white text-2xl font-bold mb-6`}>
                    {step.number}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    {step.description}
                  </p>
                  <ul className="space-y-4">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-[#00D4AA] mr-3 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className={`relative bg-gradient-to-br ${step.color} rounded-3xl p-12 aspect-square flex items-center justify-center`}>
                    <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8">
                      <step.icon className="w-32 h-32 text-white" />
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-8 right-8 w-16 h-16 bg-white/10 rounded-full" />
                    <div className="absolute bottom-8 left-8 w-24 h-24 bg-white/10 rounded-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Invest With Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              All the benefits of real estate ownership, none of the headaches
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0066FF] to-[#00D4AA] rounded-2xl flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              SQFT Exchange vs Traditional Investing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how fractional real estate stacks up
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left py-4 px-6 bg-gray-50 rounded-tl-2xl"></th>
                  <th className="py-4 px-6 bg-[#0066FF] text-white font-bold text-lg">SQFT Exchange</th>
                  <th className="py-4 px-6 bg-gray-50 font-bold text-gray-900 text-lg">Direct Ownership</th>
                  <th className="py-4 px-6 bg-gray-50 font-bold text-gray-900 text-lg rounded-tr-2xl">REITs</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Minimum Investment", sqft: "$100", direct: "$50,000+", reit: "$10-$1,000" },
                  { feature: "Property Selection", sqft: "You Choose", direct: "You Choose", reit: "Fund Decides" },
                  { feature: "Direct Ownership", sqft: "✓", direct: "✓", reit: "✗" },
                  { feature: "No Landlord Duties", sqft: "✓", direct: "✗", reit: "✓" },
                  { feature: "Diversification", sqft: "Easy", direct: "Difficult", reit: "Automatic" },
                  { feature: "Liquidity", sqft: "Secondary Market", direct: "Low", reit: "High" },
                  { feature: "Fee Transparency", sqft: "Full", direct: "Varies", reit: "Limited" },
                ].map((row, index) => (
                  <tr key={row.feature} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="py-4 px-6 font-medium text-gray-900">{row.feature}</td>
                    <td className="py-4 px-6 text-center bg-blue-50 font-semibold text-[#0066FF]">{row.sqft}</td>
                    <td className="py-4 px-6 text-center text-gray-600">{row.direct}</td>
                    <td className="py-4 px-6 text-center text-gray-600">{row.reit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#0066FF] to-[#0052CC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Start Investing?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Create your free account in minutes and browse our properties
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#0066FF] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl group"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/properties"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 border border-white/20"
              >
                Browse Properties
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
