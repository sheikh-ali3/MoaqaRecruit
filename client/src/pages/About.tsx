import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="about-title">
            About MOAQA
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to revolutionize recruitment by connecting the right talent with the right opportunities through intelligent technology.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="mission-section">
            <div className="text-primary text-4xl mb-6">
              <i className="fas fa-bullseye" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To transform the recruitment landscape by providing innovative, AI-powered solutions that streamline hiring processes, 
              enhance candidate experiences, and drive meaningful career connections. We believe that finding the right talent should 
              be efficient, fair, and accessible to all.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="vision-section">
            <div className="text-primary text-4xl mb-6">
              <i className="fas fa-eye" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become the world's leading recruitment technology platform, where every organization can find exceptional talent 
              effortlessly, and every professional can discover career opportunities that align with their aspirations and potential.
            </p>
          </div>
        </div>

        {/* Company Journey */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12" data-testid="journey-title">
            Our Journey
          </h2>
          <div className="relative" data-testid="timeline">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
            
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8" data-testid="timeline-item-2019">
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">2019 - Foundation</h3>
                    <p className="text-gray-600">Founded with a vision to revolutionize recruitment through technology and innovation.</p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="relative z-10 flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 text-left pl-8" data-testid="timeline-item-2020">
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">2020 - First Product Launch</h3>
                    <p className="text-gray-600">Launched our flagship ATS platform, serving over 100 companies in the first year.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 text-right pr-8" data-testid="timeline-item-2021">
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">2021 - AI Integration</h3>
                    <p className="text-gray-600">Integrated advanced AI capabilities for intelligent candidate matching and resume parsing.</p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="relative z-10 flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1 text-left pl-8" data-testid="timeline-item-2023">
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">2023 - Global Expansion</h3>
                    <p className="text-gray-600">Expanded globally, now serving 10,000+ companies across 50+ countries worldwide.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12" data-testid="leadership-title">
            Leadership Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="leadership-team">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 text-center" data-testid="leader-sarah">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Sarah Johnson CEO portrait" 
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sarah Johnson</h3>
              <p className="text-primary font-medium mb-4">CEO & Founder</p>
              <p className="text-gray-600 text-sm">Former VP of Talent at Google with 15+ years in recruitment technology and team leadership.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 text-center" data-testid="leader-michael">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Michael Chen CTO portrait" 
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Michael Chen</h3>
              <p className="text-primary font-medium mb-4">CTO</p>
              <p className="text-gray-600 text-sm">AI and machine learning expert with previous experience building scalable systems at Microsoft and Amazon.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 text-center" data-testid="leader-emily">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Emily Rodriguez Head of Product portrait" 
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Emily Rodriguez</h3>
              <p className="text-primary font-medium mb-4">Head of Product</p>
              <p className="text-gray-600 text-sm">Product strategy expert with a track record of launching successful B2B SaaS platforms at Salesforce.</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12" data-testid="values-title">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="values-grid">
            <div className="text-center" data-testid="value-innovation">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-lightbulb text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm">We constantly push boundaries to create cutting-edge recruitment solutions.</p>
            </div>
            
            <div className="text-center" data-testid="value-integrity">
              <div className="w-16 h-16 bg-moaqa-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-shield-alt text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Integrity</h3>
              <p className="text-gray-600 text-sm">We maintain the highest standards of honesty and transparency in all we do.</p>
            </div>
            
            <div className="text-center" data-testid="value-excellence">
              <div className="w-16 h-16 bg-moaqa-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-star text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600 text-sm">We strive for excellence in every product, service, and interaction.</p>
            </div>
            
            <div className="text-center" data-testid="value-collaboration">
              <div className="w-16 h-16 bg-moaqa-warning rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-handshake text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Collaboration</h3>
              <p className="text-gray-600 text-sm">We believe in the power of teamwork and partnerships to achieve great things.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
