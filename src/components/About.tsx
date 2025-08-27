import React from 'react';
import { MapPin, Calendar, FileText, Users, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About NARAYANI SENA</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A registered charitable NGO committed to comprehensive social welfare, community development, elder care, and animal protection in Uttarakhand.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border border-emerald-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🐄🐕👴👵</div>
                <h3 className="text-2xl font-semibold text-emerald-800">Our Core Mission</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-emerald-600 font-bold">1.</span>
                  <span className="text-gray-700">Upliftment of weaker sections of society through comprehensive welfare programs</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-600 font-bold">2.</span>
                  <span className="text-gray-700">Caring for animals, especially cows and street dogs with medical care and shelter</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-600 font-bold">3.</span>
                  <span className="text-gray-700">Supporting elderly citizens through old age home donations and care programs</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-600 font-bold">4.</span>
                  <span className="text-gray-700">Providing food, clothing, and essential items to those in need</span>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mt-4">
                We operate under the principles of charity and non-commercial activities, focusing on holistic social welfare 
                at the district level in Haldwani, Nainital, Uttarakhand.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🤝</div>
                <h3 className="text-2xl font-semibold text-blue-800">What We Do as an NGO</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <Heart className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  Social welfare programs for marginalized communities
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Old age home support with food and clothing donations
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  Cow protection and street dog care programs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5">🏥</span>
                  Healthcare camps and medical assistance
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">📚</span>
                  Educational support and skill development
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-0.5">🍽️</span>
                  Food security and nutrition programs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-0.5">👕</span>
                  Clothing distribution and essential items
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">🌱</span>
                  Environmental conservation initiatives
                </li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6 text-emerald-800" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Registration</h4>
                <p className="text-sm text-gray-600">TRSOCO66080525000006</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-blue-800" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Established</h4>
                <p className="text-sm text-gray-600">May 4, 2025</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                <p className="text-sm text-gray-600">Haldwani, Nainital</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-800" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                <p className="text-sm text-gray-600">NGO - Social Welfare</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">⚖️</div>
                <h3 className="text-2xl font-semibold text-orange-800">Legal Framework</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                Our NGO is registered under the Society Registration Act 1860, ensuring full compliance 
                with legal requirements. We maintain transparency through proper documentation, regular audits, 
                and adherence to all regulatory guidelines for charitable organizations.
              </p>
              <div className="text-sm text-orange-700 bg-orange-100 p-3 rounded">
                <strong>Operational Guidelines:</strong> All activities are purely charitable and non-commercial. 
                We do not engage in political, trade union, or commercial activities.
              </div>
            </div>

            {/* Special focus on comprehensive NGO services */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg border border-emerald-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🏠🐄🤝</div>
                <h3 className="text-2xl font-semibold text-emerald-800">Comprehensive NGO Services</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                As a full-service NGO, we provide comprehensive support including old age home donations (food & clothing), 
                cow protection programs, street dog care, social welfare initiatives, and community development projects.
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm text-emerald-700">
                <div>• Elder Care Support</div>
                <div>• Animal Welfare</div>
                <div>• Food Distribution</div>
                <div>• Clothing Donations</div>
                <div>• Healthcare Camps</div>
                <div>• Education Support</div>
              </div>
            </div>

            {/* Address Information */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🏠</div>
                <h3 className="text-2xl font-semibold text-gray-800">Our Address</h3>
              </div>
              <div className="text-gray-700">
                <p className="font-medium">8/392 Heera Nagar</p>
                <p>Haldwani, Nainital</p>
                <p>Uttarakhand, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;