import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { ContentPage } from "@shared/schema";

export default function Privacy() {
  const { data: content, isLoading, error } = useQuery({
    queryKey: ["/api/content/privacy-policy"],
    queryFn: async () => {
      const response = await fetch("/api/content/privacy-policy");
      if (!response.ok) {
        throw new Error("Failed to fetch privacy policy content");
      }
      return response.json() as Promise<ContentPage>;
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-8 w-1/3"></div>
              <div className="space-y-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-12" data-testid="privacy-error">
              <div className="text-red-500 text-xl mb-4">
                <i className="fas fa-exclamation-triangle" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Privacy Policy</h3>
              <p className="text-gray-600">Please try again later or contact support if the problem persists.</p>
            </div>
          ) : (
            <>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8" data-testid="privacy-title">
                {content?.title || "Privacy Policy"}
              </h1>
              
              <div className="prose max-w-none text-gray-700" data-testid="privacy-content">
                <p className="text-lg mb-6">Last updated: December 2023</p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
                <p className="mb-4">
                  We collect information you provide directly to us, such as when you create an account, 
                  fill out a form, or contact us. This may include your name, email address, phone number, 
                  company information, and any other information you choose to provide.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
                <p className="mb-4">We use the information we collect to provide, maintain, and improve our services, including to:</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Process your applications and provide recruitment services</li>
                  <li>Send you technical notices, updates, security alerts, and support messages</li>
                  <li>Respond to your comments, questions, and customer service requests</li>
                  <li>Monitor and analyze trends, usage, and activities in connection with our services</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Information Sharing</h2>
                <p className="mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties 
                  without your consent, except as described in this Privacy Policy.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Data Security</h2>
                <p className="mb-4">
                  We implement appropriate technical and organizational measures to protect your personal 
                  information against unauthorized access, alteration, disclosure, or destruction.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Your Rights</h2>
                <p className="mb-4">
                  You have the right to access, update, or delete your personal information. 
                  You may also opt out of certain communications from us.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Data Retention</h2>
                <p className="mb-4">
                  We retain your personal information for as long as necessary to fulfill the purposes 
                  outlined in this privacy policy, unless a longer retention period is required by law.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. International Data Transfers</h2>
                <p className="mb-4">
                  Your information may be transferred to and processed in countries other than your own. 
                  We ensure appropriate safeguards are in place to protect your information.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Changes to This Policy</h2>
                <p className="mb-4">
                  We may update this privacy policy from time to time. We will notify you of any changes 
                  by posting the new policy on this page and updating the "Last updated" date.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Contact Us</h2>
                <p className="mb-4">
                  If you have any questions about this Privacy Policy, please contact us at privacy@moaqa.com 
                  or through our contact form.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
