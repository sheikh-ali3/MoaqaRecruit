import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/AuthContext";

export default function Home() {
  const { user } = useAuthContext();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="welcome-title">
              Welcome back, {user?.firstName || "Job Seeker"}!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Your personalized dashboard is ready to help you find your next opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8" data-testid="quick-actions-title">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/jobs">
              <a className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 group" data-testid="action-browse-jobs">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-search text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Browse Jobs</h3>
                <p className="text-gray-600 text-sm">Find your perfect job from thousands of opportunities</p>
              </a>
            </Link>

            <Link href="/resume-builder">
              <a className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 group" data-testid="action-build-resume">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-file-alt text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Build Resume</h3>
                <p className="text-gray-600 text-sm">Create a professional resume with our AI-powered builder</p>
              </a>
            </Link>

            <Link href="/solutions">
              <a className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 group" data-testid="action-explore-solutions">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-cogs text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Explore Solutions</h3>
                <p className="text-gray-600 text-sm">Discover our comprehensive ERP modules</p>
              </a>
            </Link>

            <Link href="/contact">
              <a className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 group" data-testid="action-get-support">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-headset text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Support</h3>
                <p className="text-gray-600 text-sm">Contact our team for help and assistance</p>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8" data-testid="recent-activity-title">
            Your Journey So Far
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl border border-primary/20">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                  <i className="fas fa-user text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Profile Status</h3>
              </div>
              <p className="text-gray-600 mb-4">Complete your profile to get better job matches</p>
              <Link href="/resume-builder">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  Complete Profile
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-emerald-25 p-6 rounded-xl border border-emerald-200">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
                  <i className="fas fa-chart-line text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Job Recommendations</h3>
              </div>
              <p className="text-gray-600 mb-4">We've found new opportunities that match your profile</p>
              <Link href="/jobs">
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                  View Jobs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8" data-testid="resources-title">
            Career Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200" data-testid="resource-tips">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-lightbulb text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Interview Tips</h3>
              <p className="text-gray-600 text-sm mb-4">Master the art of interviewing with our comprehensive guides</p>
              <Button variant="outline" size="sm">
                Read More
              </Button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200" data-testid="resource-trends">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-trending-up text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Market Trends</h3>
              <p className="text-gray-600 text-sm mb-4">Stay updated with the latest industry trends and salary insights</p>
              <Button variant="outline" size="sm">
                Explore
              </Button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200" data-testid="resource-skills">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-graduation-cap text-white text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Skill Development</h3>
              <p className="text-gray-600 text-sm mb-4">Enhance your skills with recommended courses and certifications</p>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
