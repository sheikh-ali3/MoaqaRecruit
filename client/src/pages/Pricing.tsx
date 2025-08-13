import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PricingCard from "@/components/PricingCard";
import { Button } from "@/components/ui/button";
import type { PricingPlan } from "@shared/schema";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const { data: plans, isLoading, error } = useQuery({
    queryKey: ["/api/pricing"],
    queryFn: async () => {
      const response = await fetch("/api/pricing");
      if (!response.ok) {
        throw new Error("Failed to fetch pricing plans");
      }
      return response.json() as Promise<PricingPlan[]>;
    },
  });

  const togglePricing = () => {
    setIsYearly(!isYearly);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="pricing-title">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Flexible pricing options to fit your organization's needs, from startups to enterprise
          </p>
          
          {/* Pricing Toggle */}
          <div className="flex items-center justify-center mb-8" data-testid="pricing-toggle">
            <span className={`text-gray-700 font-medium mr-4 ${!isYearly ? 'text-primary' : ''}`}>Monthly</span>
            <button
              onClick={togglePricing}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isYearly ? 'bg-primary' : 'bg-gray-300'
              }`}
              data-testid="pricing-toggle-button"
            >
              <span className="sr-only">Toggle pricing</span>
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-gray-700 font-medium ml-4 ${isYearly ? 'text-primary' : ''}`}>
              Yearly <span className="text-emerald-600 text-sm">(Save 20%)</span>
            </span>
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 animate-pulse">
                <div className="text-center mb-8">
                  <div className="h-6 bg-gray-200 rounded mb-2 w-24 mx-auto"></div>
                  <div className="h-12 bg-gray-200 rounded mb-2 w-32 mx-auto"></div>
                  <div className="h-4 bg-gray-200 rounded w-36 mx-auto"></div>
                </div>
                <div className="space-y-4 mb-8">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12" data-testid="pricing-error">
            <div className="text-red-500 text-xl mb-4">
              <i className="fas fa-exclamation-triangle" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Pricing</h3>
            <p className="text-gray-600">Please try again later or contact support if the problem persists.</p>
          </div>
        ) : !plans?.length ? (
          <div className="text-center py-12" data-testid="no-pricing">
            <div className="text-gray-400 text-6xl mb-4">
              <i className="fas fa-credit-card" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Pricing Plans Available</h3>
            <p className="text-gray-600">Pricing information will be available soon. Please check back later.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8" data-testid="pricing-grid">
            {plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} isYearly={isYearly} />
            ))}
          </div>
        )}

        {/* Features Comparison Table */}
        {plans && plans.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8" data-testid="features-comparison-title">
              Compare Features
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-lg border border-gray-200" data-testid="features-table">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Features</th>
                    {plans.map((plan) => (
                      <th key={plan.id} className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-900">Job Postings</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">50</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Unlimited</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Unlimited</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">Resume Parsing</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Basic</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Advanced</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Advanced</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-900">Analytics</td>
                    <td className="px-6 py-4 text-center">
                      <i className="fas fa-times text-red-500"></i>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <i className="fas fa-check text-emerald-500"></i>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <i className="fas fa-check text-emerald-500"></i>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">API Access</td>
                    <td className="px-6 py-4 text-center">
                      <i className="fas fa-times text-red-500"></i>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Basic</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Full</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-900">Support</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Email</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Priority</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Dedicated</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary to-moaqa-secondary p-12 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4" data-testid="pricing-cta-title">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Choose the plan that's right for your business and start transforming your recruitment process today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => (window.location.href = "/api/login")}
                className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-gray-50 transition-colors"
                data-testid="pricing-cta-trial"
              >
                Start Free Trial
              </Button>
              <Button
                onClick={() => (window.location.href = "/contact")}
                className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-primary transition-colors"
                variant="outline"
                data-testid="pricing-cta-contact"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
