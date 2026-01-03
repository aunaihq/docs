"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ChevronDown, Search } from "lucide-react";

const faqCategories = [
  {
    name: "Getting Started",
    questions: [
      {
        question: "What is SQFT Exchange?",
        answer:
          "SQFT Exchange is a fractional real estate investment platform that allows you to invest in premium rental properties starting from just $100. You own actual shares in real properties and earn monthly rental dividends plus potential appreciation.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Creating an account is simple and takes about 5 minutes. Click 'Start Investing' and follow the prompts to enter your email, create a password, and complete identity verification (KYC). Once verified, you can link your bank account and start investing.",
      },
      {
        question: "What is the minimum investment amount?",
        answer:
          "The minimum investment varies by property but starts as low as $100. Each property listing displays its specific minimum investment requirement. This low barrier allows you to diversify across multiple properties even with a modest starting budget.",
      },
      {
        question: "Is SQFT Exchange available in my country?",
        answer:
          "SQFT Exchange is currently available to investors in the United States, United Kingdom, UAE, Singapore, and most EU countries. We're constantly expanding to new markets. Check our website for the most up-to-date list of supported countries.",
      },
    ],
  },
  {
    name: "Investing",
    questions: [
      {
        question: "How do I choose which properties to invest in?",
        answer:
          "Each property on our platform comes with detailed information including location analysis, expected returns, property photos, financial projections, and risk factors. We recommend diversifying across multiple properties, locations, and property types to spread risk.",
      },
      {
        question: "What returns can I expect?",
        answer:
          "Returns vary by property but typically include: 1) Monthly rental dividends (usually 4-6% annually), and 2) Potential capital appreciation when the property value increases. Historical average total returns across our platform have been approximately 8-10% annually, though past performance doesn't guarantee future results.",
      },
      {
        question: "How often do I receive dividends?",
        answer:
          "Dividends are paid monthly, typically within the first week of each month for the previous month's rental income. Dividends are deposited directly into your SQFT Exchange wallet, from which you can withdraw or reinvest.",
      },
      {
        question: "Can I invest in multiple properties?",
        answer:
          "Absolutely! We encourage diversification. You can invest in as many properties as you like, spreading your investment across different locations, property types, and risk profiles to build a balanced real estate portfolio.",
      },
    ],
  },
  {
    name: "Legal & Security",
    questions: [
      {
        question: "Is SQFT Exchange regulated?",
        answer:
          "Yes, all property offerings on SQFT Exchange are registered with the SEC (Securities and Exchange Commission) under Regulation A+ or Regulation D. We operate in full compliance with federal securities laws, ensuring your investments are protected by robust regulatory oversight.",
      },
      {
        question: "How are my investments protected?",
        answer:
          "Your investments are protected in several ways: 1) Each property is held in its own LLC, separating it from our company's operations, 2) We use bank-level 256-bit encryption for all data, 3) Funds are held in FDIC-insured accounts, 4) We maintain comprehensive insurance on all properties.",
      },
      {
        question: "Do I actually own part of the property?",
        answer:
          "Yes! When you invest, you receive actual ownership shares in the LLC that owns the property. This is different from REITs where you own shares in a fund. You're a direct fractional owner of real property, with all the legal rights that entails.",
      },
      {
        question: "What happens if SQFT Exchange goes out of business?",
        answer:
          "Your ownership in properties is held in separate LLCs, independent of SQFT Exchange's operations. If something were to happen to our company, a successor property manager would be appointed to continue managing the properties and distributing dividends to owners.",
      },
    ],
  },
  {
    name: "Fees & Payments",
    questions: [
      {
        question: "What fees does SQFT Exchange charge?",
        answer:
          "We charge a simple, transparent 1% annual management fee on your invested amount. There are no hidden fees, no transaction fees for buying, and no fees to receive dividends. The only additional costs are standard bank transfer fees if you choose wire transfer for deposits.",
      },
      {
        question: "How do I deposit funds?",
        answer:
          "You can deposit funds via ACH bank transfer (free, 3-5 business days), wire transfer ($25 fee, same-day), or debit card (2.5% fee, instant). We recommend ACH for the best combination of cost and speed.",
      },
      {
        question: "How do I withdraw my dividends?",
        answer:
          "Dividends accumulate in your SQFT Exchange wallet and can be withdrawn at any time to your linked bank account. ACH withdrawals are free and typically arrive within 3-5 business days. You can also reinvest dividends into new properties.",
      },
      {
        question: "Are there any tax implications?",
        answer:
          "Yes, rental dividends are generally taxed as ordinary income, and any gains from property appreciation may be subject to capital gains tax. We provide annual tax documents (K-1s) for each property you've invested in. We recommend consulting a tax professional for advice specific to your situation.",
      },
    ],
  },
  {
    name: "Selling & Liquidity",
    questions: [
      {
        question: "Can I sell my shares?",
        answer:
          "Yes! While real estate is traditionally illiquid, SQFT Exchange offers a secondary market where you can list your shares for sale to other investors. Sales are subject to finding a buyer and a small transaction fee.",
      },
      {
        question: "How long should I plan to hold my investment?",
        answer:
          "Real estate is typically a long-term investment. We recommend planning for a minimum 3-5 year holding period to ride out market cycles and maximize returns. However, you can sell on our secondary market earlier if needed.",
      },
      {
        question: "What happens when a property is sold?",
        answer:
          "When we sell a property, all shareholders receive their proportional share of the sale proceeds. We typically hold properties for 5-10 years, though this can vary based on market conditions and opportunities. You'll be notified in advance of any planned property sales.",
      },
    ],
  },
];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Find answers to common questions about investing with SQFT Exchange
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No questions found matching &ldquo;{searchTerm}&rdquo;
              </p>
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 text-[#0066FF] font-medium hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                    {category.name}
                  </h2>
                  <div className="space-y-4">
                    {category.questions.map((item, index) => {
                      const itemId = `${category.name}-${index}`;
                      const isOpen = openItems.includes(itemId);

                      return (
                        <div
                          key={index}
                          className="border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-200 transition-colors"
                        >
                          <button
                            onClick={() => toggleItem(itemId)}
                            className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                          >
                            <span className="font-semibold text-gray-900 pr-4">
                              {item.question}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                                  {item.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-600 mb-8">
              Our support team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:support@sqft.exchange"
                className="inline-flex items-center justify-center bg-[#0066FF] hover:bg-[#0052CC] text-white px-8 py-4 rounded-full font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Contact Support
              </a>
              <a
                href="/how-it-works"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-gray-700 px-8 py-4 rounded-full font-semibold border border-gray-200 transition-all duration-200"
              >
                Learn How It Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
