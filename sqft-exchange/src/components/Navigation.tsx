"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0066FF] to-[#00D4AA] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">
              SQFT<span className="text-[#0066FF]">.exchange</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/properties"
              className="text-gray-700 hover:text-[#0066FF] font-medium transition-colors"
            >
              Properties
            </Link>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-[#0066FF] font-medium transition-colors">
                Learn
                <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link
                  href="/how-it-works"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  How It Works
                </Link>
                <Link
                  href="/faq"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  FAQ
                </Link>
                <Link
                  href="/about"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  About Us
                </Link>
              </div>
            </div>
            <Link
              href="/pricing"
              className="text-gray-700 hover:text-[#0066FF] font-medium transition-colors"
            >
              Pricing
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login"
              className="text-gray-700 hover:text-[#0066FF] font-medium transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30"
            >
              Start Investing
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/properties"
                className="text-gray-700 hover:text-[#0066FF] font-medium px-4 py-2"
              >
                Properties
              </Link>
              <Link
                href="/how-it-works"
                className="text-gray-700 hover:text-[#0066FF] font-medium px-4 py-2"
              >
                How It Works
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-[#0066FF] font-medium px-4 py-2"
              >
                About Us
              </Link>
              <Link
                href="/faq"
                className="text-gray-700 hover:text-[#0066FF] font-medium px-4 py-2"
              >
                FAQ
              </Link>
              <Link
                href="/pricing"
                className="text-gray-700 hover:text-[#0066FF] font-medium px-4 py-2"
              >
                Pricing
              </Link>
              <div className="border-t border-gray-100 pt-4 px-4 flex flex-col space-y-3">
                <Link
                  href="/login"
                  className="text-center text-gray-700 hover:text-[#0066FF] font-medium py-2"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-6 py-3 rounded-full font-semibold text-center transition-all"
                >
                  Start Investing
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
