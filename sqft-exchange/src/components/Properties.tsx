"use client";

import { motion } from "framer-motion";
import { MapPin, TrendingUp, Users } from "lucide-react";

const properties = [
  {
    id: 1,
    name: "Marina Bay Tower",
    location: "Dubai, UAE",
    image: "from-blue-400 via-blue-500 to-teal-400",
    expectedReturn: "9.2%",
    minInvestment: "$100",
    funded: 78,
    investors: 2847,
    propertyType: "Residential",
    status: "Funding",
  },
  {
    id: 2,
    name: "Manhattan Loft Complex",
    location: "New York, USA",
    image: "from-purple-400 via-purple-500 to-pink-400",
    expectedReturn: "7.8%",
    minInvestment: "$250",
    funded: 92,
    investors: 1523,
    propertyType: "Residential",
    status: "Almost Full",
  },
  {
    id: 3,
    name: "Canary Wharf Office",
    location: "London, UK",
    image: "from-orange-400 via-orange-500 to-red-400",
    expectedReturn: "8.5%",
    minInvestment: "$500",
    funded: 45,
    investors: 892,
    propertyType: "Commercial",
    status: "New",
  },
  {
    id: 4,
    name: "Orchard Road Retail",
    location: "Singapore",
    image: "from-teal-400 via-teal-500 to-green-400",
    expectedReturn: "10.1%",
    minInvestment: "$100",
    funded: 65,
    investors: 3156,
    propertyType: "Retail",
    status: "Popular",
  },
  {
    id: 5,
    name: "Brickell Waterfront",
    location: "Miami, USA",
    image: "from-cyan-400 via-cyan-500 to-blue-400",
    expectedReturn: "8.9%",
    minInvestment: "$150",
    funded: 88,
    investors: 2034,
    propertyType: "Residential",
    status: "Funding",
  },
  {
    id: 6,
    name: "Shibuya Tech Hub",
    location: "Tokyo, Japan",
    image: "from-indigo-400 via-indigo-500 to-purple-400",
    expectedReturn: "7.5%",
    minInvestment: "$200",
    funded: 34,
    investors: 567,
    propertyType: "Commercial",
    status: "New",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Almost Full":
      return "bg-orange-100 text-orange-700";
    case "New":
      return "bg-green-100 text-green-700";
    case "Popular":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-blue-100 text-blue-700";
  }
};

export default function Properties() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Investment Opportunities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hand-picked properties in prime locations worldwide. Each vetted for
            maximum return potential.
          </p>
        </motion.div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300"
            >
              {/* Property Image */}
              <div
                className={`relative h-48 bg-gradient-to-br ${property.image}`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                </div>
                {/* Status Badge */}
                <div
                  className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    property.status
                  )}`}
                >
                  {property.status}
                </div>
                {/* Property Type */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                  {property.propertyType}
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0066FF] transition-colors">
                  {property.name}
                </h3>
                <p className="text-gray-500 mb-4 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {property.location}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center text-gray-500 text-sm mb-1">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Expected Return
                    </div>
                    <div className="text-lg font-bold text-[#0066FF]">
                      {property.expectedReturn} / yr
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center text-gray-500 text-sm mb-1">
                      <Users className="w-3 h-3 mr-1" />
                      Investors
                    </div>
                    <div className="text-lg font-bold text-gray-900">
                      {property.investors.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">{property.funded}% Funded</span>
                    <span className="font-medium text-gray-900">
                      Min: {property.minInvestment}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${property.funded}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-[#0066FF] to-[#00D4AA] rounded-full"
                    />
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gray-900 hover:bg-[#0066FF] text-white py-3 rounded-xl font-semibold transition-all duration-200 group-hover:shadow-lg">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Properties */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="/properties"
            className="inline-flex items-center text-[#0066FF] hover:text-[#0052CC] font-semibold text-lg group"
          >
            View All Properties
            <svg
              className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
