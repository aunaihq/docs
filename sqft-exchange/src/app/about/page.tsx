"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Award, Users, Globe2, Shield, TrendingUp } from "lucide-react";

const team = [
  {
    name: "Michael Chen",
    role: "CEO & Co-Founder",
    bio: "Former Goldman Sachs VP with 15 years in real estate investment banking",
    initials: "MC",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Sarah Williams",
    role: "CTO & Co-Founder",
    bio: "Ex-Stripe engineering lead, built fintech platforms serving millions",
    initials: "SW",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "James Rodriguez",
    role: "Chief Investment Officer",
    bio: "20+ years managing $2B+ real estate portfolios globally",
    initials: "JR",
    color: "from-teal-400 to-teal-600",
  },
  {
    name: "Emily Zhang",
    role: "Chief Legal Officer",
    bio: "Former SEC attorney specializing in securities law",
    initials: "EZ",
    color: "from-orange-400 to-orange-600",
  },
  {
    name: "David Kim",
    role: "VP of Operations",
    bio: "Scaled operations at multiple PropTech unicorns",
    initials: "DK",
    color: "from-pink-400 to-pink-600",
  },
  {
    name: "Lisa Thompson",
    role: "Head of Customer Success",
    bio: "15 years building world-class customer experience teams",
    initials: "LT",
    color: "from-green-400 to-green-600",
  },
];

const values = [
  {
    icon: Target,
    title: "Accessibility",
    description: "Making premium real estate investing accessible to everyone, not just the wealthy few.",
  },
  {
    icon: Shield,
    title: "Transparency",
    description: "Full disclosure on all fees, risks, and property details. No hidden surprises.",
  },
  {
    icon: Heart,
    title: "Trust",
    description: "Building long-term relationships through consistent, reliable service.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Rigorous property vetting and best-in-class investor experience.",
  },
];

const milestones = [
  { year: "2020", title: "Founded", description: "SQFT Exchange was born with a mission to democratize real estate" },
  { year: "2021", title: "$10M Funded", description: "Reached our first major milestone in properties funded" },
  { year: "2022", title: "10,000 Investors", description: "Our community grew to 10,000 active investors" },
  { year: "2023", title: "Global Expansion", description: "Expanded to 15 international markets" },
  { year: "2024", title: "$50M+ Funded", description: "Over $50 million in properties funded for our investors" },
];

export default function AboutPage() {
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
            <span className="inline-block bg-blue-100 text-[#0066FF] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Making Real Estate
              <span className="block gradient-text">Investing For Everyone</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We believe that everyone deserves access to the wealth-building power of 
              real estate. Our mission is to democratize property investing by removing 
              traditional barriers and making it as simple as buying stocks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "15,000+", label: "Active Investors" },
              { icon: Globe2, value: "25+", label: "Cities Worldwide" },
              { icon: TrendingUp, value: "$50M+", label: "Properties Funded" },
              { icon: Shield, value: "8.2%", label: "Avg. Annual Return" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-2xl mb-4">
                  <stat.icon className="w-7 h-7 text-[#0066FF]" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-lg"
            >
              <div className="w-16 h-16 bg-[#0066FF] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To democratize real estate investing by providing everyone with access to 
                premium properties that were traditionally reserved for institutional 
                investors and the ultra-wealthy. We&apos;re building the bridge between 
                everyday investors and exceptional real estate opportunities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-lg"
            >
              <div className="w-16 h-16 bg-[#00D4AA] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                A world where anyone can build generational wealth through real estate, 
                regardless of their background or starting capital. We envision a future 
                where property ownership is as accessible as opening a savings account, 
                empowering millions to secure their financial future.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#0066FF] to-[#00D4AA] rounded-2xl mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones in our mission to democratize real estate
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-[#0066FF] to-[#00D4AA]" />

            <div className="grid lg:grid-cols-5 gap-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative text-center lg:text-left"
                >
                  <div className="lg:absolute lg:top-0 lg:left-1/2 lg:-translate-x-1/2 w-16 h-16 mx-auto lg:mx-0 bg-white border-4 border-[#0066FF] rounded-full flex items-center justify-center mb-4 lg:mb-0">
                    <span className="text-xl font-bold text-[#0066FF]">{milestone.year}</span>
                  </div>
                  <div className="lg:pt-24">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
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
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Industry veterans committed to your investment success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6`}>
                  {member.initials}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#0066FF] font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-[#0066FF] to-[#0052CC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join 15,000+ investors building wealth through real estate
            </p>
            <a
              href="/signup"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-[#0066FF] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl"
            >
              Create Free Account
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
