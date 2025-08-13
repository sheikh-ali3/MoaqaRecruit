import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <span className="text-2xl font-bold text-white">MOAQA</span>
            </div>
            <p className="text-gray-400 mb-6">
              Transforming recruitment through intelligent technology and seamless user experiences.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                data-testid="social-linkedin"
              >
                <i className="fab fa-linkedin-in text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                data-testid="social-twitter"
              >
                <i className="fab fa-twitter text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                data-testid="social-github"
              >
                <i className="fab fa-github text-xl" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/jobs">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Jobs Portal
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/resume-builder">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Resume Builder
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/solutions">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Solutions
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/pricing">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Pricing
                  </a>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Contact
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Privacy Policy
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    Terms of Use
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/faqs">
                  <a className="text-gray-400 hover:text-white transition-colors duration-300">
                    FAQs
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Cookies Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              &copy; {currentYear} MOAQA. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <Link href="/privacy-policy">
                <a className="text-gray-400 hover:text-white transition-colors duration-300">
                  Privacy
                </a>
              </Link>
              <Link href="/terms">
                <a className="text-gray-400 hover:text-white transition-colors duration-300">
                  Terms
                </a>
              </Link>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
