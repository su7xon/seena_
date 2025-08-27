import React from 'react';
import { Target, Eye, Heart, Star } from 'lucide-react';

const Mission = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Mission & Vision
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Driven by compassion and guided by purpose, we work tirelessly to create positive change in our communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To uplift the weaker sections of society through comprehensive welfare programs, 
                provide compassionate care for animals, and foster sustainable community development 
                that creates lasting positive impact for all.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mr-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                A society where every individual has access to basic necessities, dignity, and opportunities 
                for growth, while animals receive the care and protection they deserve in a harmonious 
                and compassionate community.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <Heart className="w-12 h-12 mr-4" />
                <h3 className="text-2xl font-bold">Our Values</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span className="text-lg">Compassion and empathy in all our actions</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span className="text-lg">Transparency and accountability in operations</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span className="text-lg">Inclusive community development</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span className="text-lg">Sustainable and long-term impact</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span className="text-lg">Respect for all living beings</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">2025</div>
                <div className="text-gray-600">Established</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;