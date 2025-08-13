import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import type { FAQ } from "@shared/schema";

export default function FAQPage() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  const { data: faqs, isLoading, error } = useQuery({
    queryKey: ["/api/faqs"],
    queryFn: async () => {
      const response = await fetch("/api/faqs");
      if (!response.ok) {
        throw new Error("Failed to fetch FAQs");
      }
      return response.json() as Promise<FAQ[]>;
    },
  });

  const toggleFAQ = (id: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="faq-title">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about MOAQA's recruitment platform
          </p>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="border-b border-gray-200 last:border-b-0 p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12" data-testid="faq-error">
            <div className="text-red-500 text-xl mb-4">
              <i className="fas fa-exclamation-triangle" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading FAQs</h3>
            <p className="text-gray-600">Please try again later or contact support if the problem persists.</p>
          </div>
        ) : !faqs?.length ? (
          <div className="text-center py-12" data-testid="no-faqs">
            <div className="text-gray-400 text-6xl mb-4">
              <i className="fas fa-question-circle" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No FAQs Available</h3>
            <p className="text-gray-600">FAQ content will be available soon. Please check back later.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200" data-testid="faq-list">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="border-b border-gray-200 last:border-b-0">
                <button
                  className="w-full px-6 py-4 text-left focus:outline-none focus:bg-gray-50 hover:bg-gray-50 transition-colors duration-300"
                  onClick={() => toggleFAQ(faq.id)}
                  data-testid={`faq-question-${index}`}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    <i
                      className={`fas fa-chevron-down text-gray-400 transform transition-transform duration-300 ${
                        expandedItems.has(faq.id) ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedItems.has(faq.id) ? 'max-h-96 pb-4' : 'max-h-0'
                  }`}
                  data-testid={`faq-answer-${index}`}
                >
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary to-moaqa-secondary p-8 rounded-xl text-white">
            <h2 className="text-2xl font-bold mb-4" data-testid="faq-cta-title">
              Still have questions?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <Button
              onClick={() => (window.location.href = "/contact")}
              className="bg-white text-primary hover:bg-gray-50 px-8 py-3 text-lg font-semibold"
              data-testid="faq-cta-contact"
            >
              Contact Support
            </Button>
          </div>
        </div>

        {/* Search Section */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4" data-testid="faq-search-title">
            Quick Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center" data-testid="quick-resource-getting-started">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-rocket text-white text-xl" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Getting Started</h3>
              <p className="text-sm text-gray-600 mb-3">Learn the basics of using MOAQA platform</p>
              <Button variant="outline" size="sm">
                View Guide
              </Button>
            </div>
            
            <div className="text-center" data-testid="quick-resource-video-tutorials">
              <div className="w-12 h-12 bg-moaqa-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-play text-white text-xl" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Video Tutorials</h3>
              <p className="text-sm text-gray-600 mb-3">Watch step-by-step video guides</p>
              <Button variant="outline" size="sm">
                Watch Videos
              </Button>
            </div>
            
            <div className="text-center" data-testid="quick-resource-api-docs">
              <div className="w-12 h-12 bg-moaqa-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-code text-white text-xl" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">API Documentation</h3>
              <p className="text-sm text-gray-600 mb-3">Integration guides and API references</p>
              <Button variant="outline" size="sm">
                View Docs
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
