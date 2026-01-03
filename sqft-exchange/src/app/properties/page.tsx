"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  MapPin,
  TrendingUp,
  Users,
  Search,
  SlidersHorizontal,
  Building2,
  Home,
  Store,
  Landmark,
} from "lucide-react";

const allProperties = [
  {
    id: 1,
    name: "Marina Bay Tower",
    location: "Dubai, UAE",
    image: "from-blue-400 via-blue-500 to-teal-400",
    expectedReturn: "9.2%",
    minInvestment: 100,
    funded: 78,
    investors: 2847,
    propertyType: "Residential",
    status: "Funding",
    totalValue: 1000000,
    description: "Luxury waterfront apartments with stunning marina views",
  },
  {
    id: 2,
    name: "Manhattan Loft Complex",
    location: "New York, USA",
    image: "from-purple-400 via-purple-500 to-pink-400",
    expectedReturn: "7.8%",
    minInvestment: 250,
    propertyType: "Residential",
    funded: 92,
    investors: 1523,
    status: "Almost Full",
    totalValue: 2500000,
    description: "Modern loft apartments in the heart of Manhattan",
  },
  {
    id: 3,
    name: "Canary Wharf Office",
    location: "London, UK",
    image: "from-orange-400 via-orange-500 to-red-400",
    expectedReturn: "8.5%",
    minInvestment: 500,
    propertyType: "Commercial",
    funded: 45,
    investors: 892,
    status: "New",
    totalValue: 5000000,
    description: "Premium Grade-A office space in London financial district",
  },
  {
    id: 4,
    name: "Orchard Road Retail",
    location: "Singapore",
    image: "from-teal-400 via-teal-500 to-green-400",
    expectedReturn: "10.1%",
    minInvestment: 100,
    propertyType: "Retail",
    funded: 65,
    investors: 3156,
    status: "Popular",
    totalValue: 3000000,
    description: "High-traffic retail space on Singapore premier shopping street",
  },
  {
    id: 5,
    name: "Brickell Waterfront",
    location: "Miami, USA",
    image: "from-cyan-400 via-cyan-500 to-blue-400",
    expectedReturn: "8.9%",
    minInvestment: 150,
    propertyType: "Residential",
    funded: 88,
    investors: 2034,
    status: "Funding",
    totalValue: 1800000,
    description: "Luxury condos with bay views in Miami financial district",
  },
  {
    id: 6,
    name: "Shibuya Tech Hub",
    location: "Tokyo, Japan",
    image: "from-indigo-400 via-indigo-500 to-purple-400",
    expectedReturn: "7.5%",
    minInvestment: 200,
    propertyType: "Commercial",
    funded: 34,
    investors: 567,
    status: "New",
    totalValue: 4000000,
    description: "Modern co-working and tech office space in Shibuya",
  },
  {
    id: 7,
    name: "Amsterdam Canal House",
    location: "Amsterdam, Netherlands",
    image: "from-emerald-400 via-emerald-500 to-teal-400",
    expectedReturn: "7.2%",
    minInvestment: 300,
    propertyType: "Residential",
    funded: 55,
    investors: 743,
    status: "Funding",
    totalValue: 2200000,
    description: "Historic canal house converted to luxury apartments",
  },
  {
    id: 8,
    name: "Sydney Harbour Complex",
    location: "Sydney, Australia",
    image: "from-rose-400 via-rose-500 to-pink-400",
    expectedReturn: "8.8%",
    minInvestment: 250,
    propertyType: "Mixed Use",
    funded: 72,
    investors: 1876,
    status: "Popular",
    totalValue: 3500000,
    description: "Mixed-use development near Sydney Opera House",
  },
  {
    id: 9,
    name: "Berlin Innovation Center",
    location: "Berlin, Germany",
    image: "from-amber-400 via-amber-500 to-orange-400",
    expectedReturn: "8.1%",
    minInvestment: 150,
    propertyType: "Commercial",
    funded: 41,
    investors: 628,
    status: "New",
    totalValue: 2800000,
    description: "Startup and innovation hub in trendy Kreuzberg district",
  },
];

const propertyTypes = [
  { name: "All", icon: Building2 },
  { name: "Residential", icon: Home },
  { name: "Commercial", icon: Landmark },
  { name: "Retail", icon: Store },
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

export default function PropertiesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("funded");

  const filteredProperties = allProperties
    .filter((property) => {
      const matchesSearch =
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType =
        selectedType === "All" || property.propertyType === selectedType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "funded") return b.funded - a.funded;
      if (sortBy === "return")
        return parseFloat(b.expectedReturn) - parseFloat(a.expectedReturn);
      if (sortBy === "minInvestment") return a.minInvestment - b.minInvestment;
      return 0;
    });

  return (
    <main className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Investment Properties
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse our curated selection of premium real estate investments
              across the globe
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Property Type Filter */}
            <div className="flex flex-wrap gap-2">
              {propertyTypes.map((type) => (
                <button
                  key={type.name}
                  onClick={() => setSelectedType(type.name)}
                  className={`flex items-center px-4 py-2 rounded-full font-medium transition-all ${
                    selectedType === type.name
                      ? "bg-[#0066FF] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <type.icon className="w-4 h-4 mr-2" />
                  {type.name}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-100 border-0 rounded-xl px-4 py-2 font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="funded">Most Funded</option>
                <option value="return">Highest Return</option>
                <option value="minInvestment">Lowest Minimum</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-gray-600">
            Showing {filteredProperties.length} properties
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300"
              >
                {/* Property Image */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${property.image}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      property.status
                    )}`}
                  >
                    {property.status}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {property.propertyType}
                  </div>
                </div>

                {/* Property Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0066FF] transition-colors">
                    {property.name}
                  </h3>
                  <p className="text-gray-500 mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {property.location}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {property.description}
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
                      <span className="text-gray-500">
                        {property.funded}% Funded
                      </span>
                      <span className="font-medium text-gray-900">
                        Min: ${property.minInvestment}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#0066FF] to-[#00D4AA] rounded-full transition-all duration-500"
                        style={{ width: `${property.funded}%` }}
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
        </div>
      </section>

      <Footer />
    </main>
  );
}
