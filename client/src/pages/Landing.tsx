import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleGetStarted = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
                Transform Your <span className="text-yellow-300">Recruitment</span> Process
              </h1>
              <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed" data-testid="hero-subtitle">
                MOAQA is the next-generation recruitment ERP platform that streamlines hiring for enterprises and empowers job seekers with intelligent matching technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleGetStarted}
                  className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-gray-50 transition-colors transform hover:scale-105"
                  data-testid="cta-get-started"
                >
                  <i className="fas fa-rocket mr-2" />
                  Get Started
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-primary transition-colors"
                  data-testid="cta-watch-demo"
                >
                  <i className="fas fa-play mr-2" />
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1026&h=684"
                alt="Modern office recruitment team"
                className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <i className="fas fa-users text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">50K+</p>
                    <p className="text-gray-600">Jobs Matched</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-jobs">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-gray-600">Active Jobs</div>
            </div>
            <div className="text-center" data-testid="stat-clients">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600">Enterprise Clients</div>
            </div>
            <div className="text-center" data-testid="stat-seekers">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-gray-600">Job Seekers</div>
            </div>
            <div className="text-center" data-testid="stat-accuracy">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600">Match Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Enterprises */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4" data-testid="enterprise-benefits-title">
              Benefits for Enterprises
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Streamline your recruitment process with our comprehensive ERP solution designed for modern businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="benefit-matching">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-search text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Smart Candidate Matching</h3>
              <p className="text-gray-600 mb-6">AI-powered algorithms match the best candidates to your job requirements with 95% accuracy.</p>
              <Link href="/solutions">
                <a className="text-primary font-semibold hover:text-blue-600">Learn More <i className="fas fa-arrow-right ml-1" /></a>
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="benefit-analytics">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-chart-bar text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Advanced Analytics</h3>
              <p className="text-gray-600 mb-6">Get deep insights into your recruitment pipeline with comprehensive reporting and analytics.</p>
              <Link href="/solutions">
                <a className="text-primary font-semibold hover:text-blue-600">Learn More <i className="fas fa-arrow-right ml-1" /></a>
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow" data-testid="benefit-hiring">
              <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-clock text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Faster Hiring</h3>
              <p className="text-gray-600 mb-6">Reduce time-to-hire by 60% with automated screening and streamlined workflows.</p>
              <Link href="/solutions">
                <a className="text-primary font-semibold hover:text-blue-600">Learn More <i className="fas fa-arrow-right ml-1" /></a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Job Seekers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6" data-testid="jobseeker-benefits-title">
                Benefits for Job Seekers
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Find your dream job with our intelligent matching system and comprehensive career tools.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4" data-testid="benefit-personalized">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fas fa-user-check text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Job Matching</h3>
                    <p className="text-gray-600">Get job recommendations tailored to your skills, experience, and career goals.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="benefit-resume">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fas fa-file-alt text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Resume Builder</h3>
                    <p className="text-gray-600">Create professional resumes with our NLP-powered builder and real-time preview.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="benefit-insights">
                  <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fas fa-chart-line text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Career Insights</h3>
                    <p className="text-gray-600">Get market insights, salary trends, and skill gap analysis to boost your career.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button
                  onClick={handleGetStarted}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold"
                  data-testid="cta-career-journey"
                >
                  Start Your Career Journey
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1171&h=781"
                alt="Diverse job seekers networking"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                    <i className="fas fa-thumbs-up text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">98%</p>
                    <p className="text-gray-600">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" data-testid="cta-title">
            Ready to Transform Your Recruitment?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
            Join thousands of companies and job seekers who have already revolutionized their hiring process with MOAQA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleGetStarted}
              className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-gray-50 transition-colors"
              data-testid="cta-start-trial"
            >
              Start Free Trial
            </Button>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "/contact")}
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-primary transition-colors"
              data-testid="cta-schedule-demo"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
