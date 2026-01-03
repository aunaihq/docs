"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Software Engineer",
    location: "San Francisco, CA",
    image: "from-blue-400 to-blue-600",
    initials: "SM",
    content:
      "I've always wanted to invest in real estate but never had the capital. SQFT Exchange let me start with just $500, and now I'm earning monthly dividends from properties in three different countries!",
    rating: 5,
    invested: "$12,500",
    monthlyReturn: "$95",
  },
  {
    id: 2,
    name: "James Chen",
    role: "Financial Analyst",
    location: "New York, NY",
    image: "from-purple-400 to-purple-600",
    initials: "JC",
    content:
      "The transparency is incredible. I can see exactly where my money goes, track property performance in real-time, and the returns have been consistently above market average.",
    rating: 5,
    invested: "$45,000",
    monthlyReturn: "$340",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Marketing Director",
    location: "Miami, FL",
    image: "from-teal-400 to-teal-600",
    initials: "ER",
    content:
      "No more dealing with tenants or maintenance! I've been investing for 2 years now and the passive income has become a significant part of my monthly budget. Highly recommend!",
    rating: 5,
    invested: "$28,000",
    monthlyReturn: "$215",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Trusted by Thousands
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Investors Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join over 15,000 investors who are building wealth through fractional
            real estate ownership
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 right-8">
                <div className="w-10 h-10 bg-[#0066FF] rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="text-sm text-gray-500">Total Invested</div>
                  <div className="text-lg font-bold text-gray-900">
                    {testimonial.invested}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Monthly Return</div>
                  <div className="text-lg font-bold text-green-600">
                    {testimonial.monthlyReturn}
                  </div>
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${testimonial.image} rounded-full flex items-center justify-center text-white font-bold`}
                >
                  {testimonial.initials}
                </div>
                <div className="ml-4">
                  <div className="font-bold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role} • {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <p className="text-center text-gray-500 mb-8">
            Trusted and regulated • Your investments are protected
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["SEC Regulated", "FDIC Insured", "256-bit Encryption", "SOC 2 Certified"].map(
              (badge, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 text-gray-600"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span className="font-medium">{badge}</span>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
