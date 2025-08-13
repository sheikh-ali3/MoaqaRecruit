import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { ContentPage } from "@shared/schema";

export default function Terms() {
  const { data: content, isLoading, error } = useQuery({
    queryKey: ["/api/content/terms"],
    queryFn: async () => {
      const response = await fetch("/api/content/terms");
      if (!response.ok) {
        throw new Error("Failed to fetch terms content");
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
            <div className="text-center py-12" data-testid="terms-error">
              <div className="text-red-500 text-xl mb-4">
                <i className="fas fa-exclamation-triangle" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Terms of Use</h3>
              <p className="text-gray-600">Please try again later or contact support if the problem persists.</p>
            </div>
          ) : (
            <>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8" data-testid="terms-title">
                {content?.title || "Terms of Use"}
              </h1>
              
              <div className="prose max-w-none text-gray-700" data-testid="terms-content">
                <p className="text-lg mb-6">Last updated: December 2023</p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
                <p className="mb-4">
                  By accessing and using MOAQA's services, you accept and agree to be bound by the 
                  terms and provision of this agreement. If you do not agree to these terms, you 
                  should not use our services.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Service Description</h2>
                <p className="mb-4">
                  MOAQA provides recruitment and talent management solutions including but not limited 
                  to applicant tracking, resume building, job matching services, and enterprise ERP modules.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. User Responsibilities</h2>
                <p className="mb-4">Users are responsible for:</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Providing accurate and truthful information</li>
                  <li>Maintaining the confidentiality of account credentials</li>
                  <li>Complying with all applicable laws and regulations</li>
                  <li>Respecting the rights and privacy of other users</li>
                  <li>Using the service in a professional and appropriate manner</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Prohibited Uses</h2>
                <p className="mb-4">You may not use our service for any illegal or unauthorized purpose nor may you, in the use of the service, violate any laws in your jurisdiction. Prohibited activities include but are not limited to:</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Posting false or misleading information</li>
                  <li>Attempting to gain unauthorized access to our systems</li>
                  <li>Interfering with or disrupting the service</li>
                  <li>Violating intellectual property rights</li>
                  <li>Harassment or discrimination against other users</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Account Termination</h2>
                <p className="mb-4">
                  We reserve the right to suspend or terminate your account if you violate these terms 
                  or engage in activities that harm our service or other users.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Intellectual Property</h2>
                <p className="mb-4">
                  All content, trademarks, and other intellectual property on our platform remain 
                  our property or that of our licensors. You may not use our intellectual property 
                  without explicit permission.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Limitation of Liability</h2>
                <p className="mb-4">
                  MOAQA shall not be liable for any indirect, incidental, special, consequential, 
                  or punitive damages resulting from your use of the service, even if we have been 
                  advised of the possibility of such damages.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Privacy</h2>
                <p className="mb-4">
                  Your privacy is important to us. Please refer to our Privacy Policy for information 
                  about how we collect, use, and disclose your personal information.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Modifications</h2>
                <p className="mb-4">
                  We reserve the right to modify these terms at any time. Your continued use of the 
                  service constitutes acceptance of any changes. We will notify users of significant 
                  changes via email or platform notifications.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Governing Law</h2>
                <p className="mb-4">
                  These terms shall be governed by and construed in accordance with the laws of 
                  California, United States, without regard to conflict of law principles.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Contact Information</h2>
                <p className="mb-4">
                  If you have any questions about these Terms of Use, please contact us at 
                  legal@moaqa.com or through our contact form.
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
