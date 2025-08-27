import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, FileText, Building, Send, User } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      inquiryType: 'general'
    });
    setIsSubmitting(false);
  };

  const keyContacts = [
    {
      name: "Rudraksh Singh Bisht",
      position: "President/Founder",
      email: "rudrakshsingh27bisht@gmail.com",
      phone: "+91-9999999999",
      color: "blue"
    },
    {
      name: "Lata Bisht",
      position: "Secretary",
      email: "narayanisenauk@gmail.com",
      phone: "+91-9999999999",
      color: "emerald"
    },
    {
      name: "Shiva Haryal",
      position: "Treasurer",
      email: "shivaharya03@gmail.com",
      phone: "+91-9759000001",
      color: "orange"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with us to learn more about our work, volunteer opportunities, or to seek assistance.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200">
              <div className="flex items-center mb-6">
                <div className="text-3xl mr-3">🏢</div>
                <h3 className="text-2xl font-bold text-emerald-900">Organization Details</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Building className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Organization Name</p>
                    <p className="text-gray-700">NARAYANI SENA (नारायणी सेना)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Registration Number</p>
                    <p className="text-gray-700">TRSOCO66080525000006</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="text-gray-700">8/392 Heera nagar, Haldwani, Nainital, Uttarakhand</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Primary Email</p>
                    <a 
                      href="mailto:narayanisenauk@gmail.com"
                      className="text-emerald-600 hover:text-emerald-800 transition-colors"
                    >
                      narayanisenauk@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <div className="flex items-center mb-6">
                <div className="text-3xl mr-3">👥</div>
                <h3 className="text-2xl font-bold text-blue-900">Key Contacts</h3>
              </div>
              <div className="space-y-6">
                {keyContacts.map((contact, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-blue-200">
                    <div className="flex items-center mb-3">
                      <div className={`w-10 h-10 bg-gradient-to-br from-${contact.color}-500 to-${contact.color}-600 rounded-full flex items-center justify-center mr-3`}>
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{contact.name}</p>
                        <p className="text-sm text-gray-600">{contact.position}</p>
                      </div>
                    </div>
                    <div className="space-y-2 ml-13">
                      <a 
                        href={`mailto:${contact.email}`}
                        className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        {contact.email}
                      </a>
                      <a 
                        href={`tel:${contact.phone}`}
                        className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-center mb-6">
              <div className="text-3xl mr-3">📝</div>
              <h3 className="text-2xl font-bold text-gray-900">Send us a Message</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                    Inquiry Type *
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    required
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="volunteer">Volunteer Opportunity</option>
                    <option value="donation">Donation Information</option>
                    <option value="help">Need Help/Assistance</option>
                    <option value="partnership">Partnership</option>
                    <option value="animal">Animal Care</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="Brief subject of your message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="Please describe your inquiry in detail..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Sending Message...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* How We Can Help Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border border-orange-200">
            <div className="flex items-center mb-6">
              <div className="text-3xl mr-3">🤝</div>
              <h3 className="text-2xl font-bold text-orange-900">How We Can Help</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-orange-800 font-bold text-sm mt-1">1</span>
                <div>
                  <p className="font-medium text-gray-900">Social Welfare Support</p>
                  <p className="text-gray-700 text-sm">We provide assistance to marginalized communities through various welfare programs.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-orange-800 font-bold text-sm mt-1">2</span>
                <div>
                  <p className="font-medium text-gray-900">Animal Care 🐄🐕</p>
                  <p className="text-gray-700 text-sm">We care for cows and street dogs, providing medical care and shelter.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-orange-800 font-bold text-sm mt-1">3</span>
                <div>
                  <p className="font-medium text-gray-900">Community Development</p>
                  <p className="text-gray-700 text-sm">We work on sustainable community development projects and initiatives.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-orange-800 font-bold text-sm mt-1">4</span>
                <div>
                  <p className="font-medium text-gray-900">Emergency Relief</p>
                  <p className="text-gray-700 text-sm">We provide immediate assistance during natural disasters and emergencies.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200">
            <div className="flex items-center mb-6">
              <div className="text-3xl mr-3">🌟</div>
              <h3 className="text-2xl font-bold text-purple-900">Get Involved</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Volunteer Opportunities</p>
                  <p className="text-gray-700 text-sm">Join our team of dedicated volunteers and make a difference in your community.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Partnerships</p>
                  <p className="text-gray-700 text-sm">We welcome partnerships with other organizations and institutions.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Building className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Donations</p>
                  <p className="text-gray-700 text-sm">Support our cause through financial contributions or in-kind donations.</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-purple-200">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#volunteer"
                    className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg text-center font-medium hover:bg-purple-700 transition-colors"
                  >
                    Volunteer Now
                  </a>
                  <a
                    href="#donate"
                    className="flex-1 border-2 border-purple-600 text-purple-600 py-2 px-4 rounded-lg text-center font-medium hover:bg-purple-600 hover:text-white transition-colors"
                  >
                    Donate Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Legal Information */}
        <div className="mt-12 bg-gray-100 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-2" />
            Legal Information
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            NARAYANI SENA is a registered charitable organization under the Society Registration Act 1860. 
            We operate in compliance with all applicable laws and regulations. All our activities are 
            non-commercial and purely charitable in nature. Registration Number: TRSOCO66080525000006
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;