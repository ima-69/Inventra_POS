import { Link } from 'react-router-dom'

export default function TermsServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="relative z-20 bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Inventra POS
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/features" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Features</Link>
              <Link to="/pricing" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Pricing</Link>
              <Link to="/about" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">About</Link>
              <Link to="/contact" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Contact</Link>
            </nav>

            {/* Header Actions */}
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-600 hover:text-orange-600 transition-colors font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Terms of
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Please read these terms carefully before using our service. By using Inventra POS, you agree to be bound by these terms.
            </p>
            <p className="text-sm text-gray-500 mt-4">Last updated: January 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200/50">
            <div className="prose prose-lg max-w-none">
              
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">1. Acceptance of Terms</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>By accessing and using Inventra POS ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">2. Description of Service</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>Inventra POS is a cloud-based point of sale system that provides businesses with tools to manage sales, inventory, customers, and reporting. The service includes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Point of sale transaction processing</li>
                  <li>Inventory management and tracking</li>
                  <li>Customer relationship management</li>
                  <li>Sales reporting and analytics</li>
                  <li>Multi-user access and permissions</li>
                  <li>Data backup and recovery services</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">3. User Accounts</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>To use our service, you must create an account. You agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and update your account information</li>
                  <li>Keep your password secure and confidential</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">4. Payment Terms</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>Our service is provided on a subscription basis. Payment terms include:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Monthly or annual subscription fees as selected</li>
                  <li>Payment is due in advance for each billing period</li>
                  <li>All fees are non-refundable except as required by law</li>
                  <li>We may change our pricing with 30 days' notice</li>
                  <li>Failed payments may result in service suspension</li>
                  <li>You are responsible for all applicable taxes</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">5. Acceptable Use</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>You agree to use our service only for lawful purposes and in accordance with these terms. You may not:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the service for any illegal or unauthorized purpose</li>
                  <li>Violate any laws or regulations</li>
                  <li>Transmit harmful or malicious code</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with the proper functioning of the service</li>
                  <li>Use the service to compete with us</li>
                  <li>Share your account credentials with others</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">6. Intellectual Property</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>The service and its original content, features, and functionality are owned by Inventra POS and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You may not:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Copy, modify, or distribute our software</li>
                  <li>Reverse engineer or attempt to extract source code</li>
                  <li>Remove any proprietary notices or labels</li>
                  <li>Create derivative works based on our service</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">7. Data and Privacy</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>Your data and privacy are important to us. By using our service, you agree to our Privacy Policy, which governs how we collect, use, and protect your information. You retain ownership of your data and grant us a license to use it solely to provide the service.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">8. Service Availability</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>We strive to maintain high service availability but cannot guarantee uninterrupted access. The service may be temporarily unavailable due to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Scheduled maintenance and updates</li>
                  <li>Technical difficulties or system failures</li>
                  <li>Force majeure events beyond our control</li>
                  <li>Security measures or investigations</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">9. Termination</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>Either party may terminate this agreement at any time. Upon termination:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your right to use the service will cease immediately</li>
                  <li>We may delete your account and data after a reasonable period</li>
                  <li>You remain responsible for any outstanding payments</li>
                  <li>Certain provisions will survive termination</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">10. Disclaimers and Limitations</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES AND LIMIT OUR LIABILITY FOR DAMAGES TO THE AMOUNT YOU PAID FOR THE SERVICE IN THE PREVIOUS 12 MONTHS.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">11. Indemnification</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>You agree to indemnify and hold harmless Inventra POS from any claims, damages, or expenses arising from your use of the service or violation of these terms.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">12. Governing Law</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>These terms shall be governed by and construed in accordance with the laws of the State of California, without regard to conflict of law principles. Any disputes shall be resolved in the courts of San Francisco County, California.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">13. Changes to Terms</h2>
              <div className="text-gray-600 space-y-4 mb-8">
                <p>We reserve the right to modify these terms at any time. We will notify users of material changes by email or through the service. Continued use after changes constitutes acceptance of the new terms.</p>
              </div>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">14. Contact Information</h2>
              <div className="text-gray-600 space-y-4">
                <p>If you have any questions about these terms, please contact us:</p>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p><strong>Email:</strong> legal@inventrapos.com</p>
                  <p><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-200/50">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Questions About Our Terms?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Our legal team is available to help clarify any questions you may have about our terms of service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/25"
              >
                Contact Legal Team
              </Link>
              <Link
                to="/help-center"
                className="px-8 py-4 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-700 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-white border-t border-gray-200/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Inventra POS</span>
              </div>
              <p className="text-gray-600 mb-6 max-w-md">
                The next-generation point of sale system designed for modern businesses. 
                Streamline operations and boost productivity.
              </p>
              <div className="flex space-x-4">
                <a href="https://twitter.com/inventrapos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors">
                  <svg className="w-5 h-5 text-gray-600 hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="https://facebook.com/inventrapos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors">
                  <svg className="w-5 h-5 text-gray-600 hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com/company/inventrapos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors">
                  <svg className="w-5 h-5 text-gray-600 hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/features" className="text-gray-600 hover:text-orange-600 transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="text-gray-600 hover:text-orange-600 transition-colors">Pricing</Link></li>
                <li><Link to="/about" className="text-gray-600 hover:text-orange-600 transition-colors">About</Link></li>
                <li><Link to="/contact" className="text-gray-600 hover:text-orange-600 transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/help-center" className="text-gray-600 hover:text-orange-600 transition-colors">Help Center</Link></li>
                <li><Link to="/documentation" className="text-gray-600 hover:text-orange-600 transition-colors">Documentation</Link></li>
                <li><Link to="/privacy-policy" className="text-gray-600 hover:text-orange-600 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-service" className="text-orange-600 font-medium">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200/50 mt-8 pt-8 text-center">
            <p className="text-gray-600 text-sm">
              © 2025 Inventra POS. All rights reserved. Designed and Developed by Zynaptrix.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
