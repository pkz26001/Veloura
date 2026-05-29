'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqs = [
    {
      category: 'Delivery',
      items: [
        {
          q: 'Do you offer same-day delivery?',
          a: 'Yes! We offer same-day delivery in Dubai for orders placed before 2 PM. Express delivery costs AED 50.',
        },
        {
          q: 'What are the delivery charges?',
          a: 'Standard delivery (1-2 days): AED 20, Express (Same Day): AED 50, Overnight: AED 80, Store Pickup: Free',
        },
        {
          q: 'Do you deliver outside Dubai?',
          a: 'Yes, we deliver across all Emirates in UAE. Delivery time varies by location (1-3 business days).',
        },
      ],
    },
    {
      category: 'Products',
      items: [
        {
          q: 'Can I personalize gifts?',
          a: 'Yes! Many items can be personalized with custom text, names, or messages. Check the "Personalize" option on product pages.',
        },
        {
          q: 'Are products fresh?',
          a: 'All perishable items (flowers, cakes) are fresh and made to order. Delivery timing ensures optimal freshness.',
        },
        {
          q: 'How long are products valid?',
          a: 'Flowers last 5-7 days, cakes 3-4 days in cold storage. Chocolates and gifts have longer shelf lives.',
        },
      ],
    },
    {
      category: 'Payments',
      items: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept Credit/Debit cards, PayPal, Apple Pay, Google Pay, Cash on Delivery, and Bank Transfer.',
        },
        {
          q: 'Is it safe to pay online?',
          a: 'Yes! We use Stripe and PayPal for secure payments with PCI compliance. Your data is encrypted.',
        },
        {
          q: 'Can I pay on delivery?',
          a: 'Yes! Cash on Delivery is available for most areas in Dubai and UAE.',
        },
      ],
    },
    {
      category: 'Orders & Returns',
      items: [
        {
          q: 'Can I cancel my order?',
          a: 'You can cancel within 2 hours of placement. Contact us immediately at support@veloura.ae',
        },
        {
          q: 'What is your return policy?',
          a: 'We offer 30-day returns for unused items in original packaging. Personalized items cannot be returned.',
        },
        {
          q: 'Can I modify my order after placing?',
          a: 'Yes, within 1 hour of placement. Please contact support immediately.',
        },
      ],
    },
  ];

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-luxury-ivory py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-luxury-navy mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600">Find answers to common questions about our products and services</p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        {faqs.map((category, catIndex) => (
          <div key={catIndex} className="mb-12">
            <h2 className="text-2xl font-bold text-luxury-navy mb-6">{category.category}</h2>

            <div className="space-y-4">
              {category.items.map((faq, itemIndex) => {
                const globalIndex = catIndex * 100 + itemIndex;
                const isOpen = openItems.includes(globalIndex);

                return (
                  <motion.div
                    key={itemIndex}
                    initial={false}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleItem(globalIndex)}
                      className="w-full px-6 py-4 bg-luxury-ivory hover:bg-luxury-gold/10 transition flex items-center justify-between"
                    >
                      <h3 className="font-semibold text-luxury-navy text-left">{faq.q}</h3>
                      <ChevronDown
                        className={`h-5 w-5 text-luxury-gold transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 py-4 bg-white border-t border-gray-200"
                      >
                        <p className="text-gray-600">{faq.a}</p>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Contact Section */}
        <div className="mt-12 p-6 bg-luxury-ivory rounded-lg text-center">
          <h3 className="text-xl font-bold text-luxury-navy mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Our customer support team is here to help
          </p>
          <a
            href="mailto:support@veloura.ae"
            className="inline-block px-6 py-2 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
