import React from 'react';
import { TrendingUp, Users, Heart, Award, MapPin, Calendar } from 'lucide-react';

const Impact = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: "500+",
      label: "Lives Transformed",
      description: "Individuals and families supported through our programs",
      color: "blue"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "50+",
      label: "Animals Rescued",
      description: "Street animals provided with care and shelter",
      color: "emerald"
    },
    {
      icon: <Award className="w-8 h-8" />,
      number: "25+",
      label: "Active Programs",
      description: "Ongoing initiatives across various sectors",
      color: "orange"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: "100+",
      label: "Volunteers",
      description: "Dedicated individuals working for the cause",
      color: "purple"
    }
  ];

  const achievements = [
    {
      year: "2025",
      title: "Organization Founded",
      description: "NARAYANI SENA was officially registered as a charitable organization"
    },
    {
      year: "2025",
      title: "First Community Program",
      description: "Launched our first community welfare initiative in Haldwani"
    },
    {
      year: "2025",
      title: "Animal Rescue Center",
      description: "Established dedicated facilities for animal care and rehabilitation"
    },
    {
      year: "2025",
      title: "Educational Support",
      description: "Started scholarship and educational support programs for underprivileged children"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "from-blue-500 to-blue-600",
      emerald: "from-emerald-500 to-emerald-600",
      orange: "from-orange-500 to-orange-600",
      purple: "from-purple-500 to-purple-600"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Measuring success through the positive changes we bring to communities and lives we touch.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`w-20 h-20 bg-gradient-to-br ${getColorClasses(stat.color)} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <div className="text-white">
                  {stat.icon}
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Impact Stories */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Creating Lasting Change</h3>
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-blue-800 mb-3">Community Transformation</h4>
                <p className="text-gray-700">
                  Through our comprehensive welfare programs, we've helped transform entire communities, 
                  providing access to healthcare, education, and livelihood opportunities that create 
                  sustainable positive change.
                </p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-emerald-800 mb-3">Animal Welfare Success</h4>
                <p className="text-gray-700">
                  Our dedicated animal rescue and care programs have saved countless lives, providing 
                  medical treatment, shelter, and finding loving homes for abandoned and injured animals.
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Community impact"
              className="rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Journey</h3>
          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {achievement.year}
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Be Part of Our Impact</h3>
            <p className="text-xl mb-6 opacity-90">
              Join us in creating positive change and making a difference in the lives of those who need it most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#volunteer"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                Become a Volunteer
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;