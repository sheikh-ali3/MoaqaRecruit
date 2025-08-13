import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SolutionCard from "@/components/SolutionCard";

const solutions = [
  {
    icon: "fas fa-users",
    title: "HRMS",
    description: "Complete Human Resource Management System with employee tracking, payroll integration, and performance analytics.",
    features: [
      "Employee Onboarding",
      "Performance Management", 
      "Leave Management",
      "Attendance Tracking",
    ],
  },
  {
    icon: "fas fa-handshake",
    title: "CRM",
    description: "Customer Relationship Management to track leads, manage client interactions, and boost sales performance.",
    features: [
      "Lead Management",
      "Sales Pipeline",
      "Customer Analytics",
      "Email Integration",
    ],
  },
  {
    icon: "fas fa-calculator",
    title: "Payroll",
    description: "Automated payroll processing with tax calculations, benefits management, and compliance reporting.",
    features: [
      "Automated Calculations",
      "Tax Compliance",
      "Benefits Management",
      "Direct Deposit",
    ],
  },
  {
    icon: "fas fa-chart-bar",
    title: "Analytics",
    description: "Advanced business intelligence and reporting tools to make data-driven decisions across all departments.",
    features: [
      "Real-time Dashboards",
      "Custom Reports",
      "Predictive Analytics",
      "Data Visualization",
    ],
  },
  {
    icon: "fas fa-cogs",
    title: "Workflow Automation",
    description: "Streamline business processes with intelligent workflow automation and approval systems.",
    features: [
      "Process Automation",
      "Approval Workflows",
      "Task Management",
      "Integration Hub",
    ],
  },
  {
    icon: "fas fa-shield-alt",
    title: "Security & Compliance",
    description: "Enterprise-grade security features and compliance management to protect your business data.",
    features: [
      "Data Encryption",
      "Access Control",
      "Audit Trails",
      "GDPR Compliance",
    ],
  },
];

export default function Solutions() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="solutions-title">
            Our Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive ERP modules designed to streamline your business operations and enhance productivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="solutions-grid">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} solution={solution} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary to-moaqa-secondary p-12 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4" data-testid="solutions-cta-title">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Get started with our comprehensive ERP solutions today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => (window.location.href = "/contact")}
                className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors"
                data-testid="solutions-cta-contact"
              >
                Contact Sales
              </button>
              <button
                onClick={() => (window.location.href = "/pricing")}
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors"
                data-testid="solutions-cta-pricing"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
