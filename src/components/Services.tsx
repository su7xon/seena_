import React from 'react';
import { Heart, Users, PawPrint, Hand as Hands, BookOpen, Home } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Welfare Programs",
      description: "Supporting marginalized communities through various welfare initiatives including healthcare, education, and economic empowerment.",
      features: ["Healthcare support", "Educational assistance", "Economic empowerment", "Skill development"]
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Animal Care Services",
      description: "Dedicated care for cows and street dogs, ensuring their health, vaccination, and shelter needs are met.",
      features: ["Veterinary care", "Vaccination programs", "Shelter facilities", "Feeding programs"]
    },
    {
      icon: <Hands className="w-8 h-8" />,
      title: "Community Outreach",
      description: "Engaging with local communities to identify needs and provide targeted support through collaborative programs.",
      features: ["Community surveys", "Awareness campaigns", "Volunteer programs", "Local partnerships"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Educational Support",
      description: "Providing educational resources and support to underprivileged children and adults in our community.",
      features: ["School supplies", "Tutoring programs", "Adult literacy", "Scholarship assistance"]
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Shelter & Housing",
      description: "Working to provide safe shelter and housing solutions for those in need within our community.",
      features: ["Temporary shelter", "Housing assistance", "Rehabilitation support", "Emergency accommodation"]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Emergency Relief",
      description: "Rapid response to natural disasters and emergencies, providing immediate aid and support to affected communities.",
      features: ["Disaster response", "Emergency supplies", "Medical aid", "Rehabilitation support"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive services focused on social welfare, community development, and animal care to create lasting positive impact.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <div className="text-blue-800">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg p-8 text-white">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4">Need Our Help?</h3>
            <p className="text-xl mb-6 opacity-90">
              If you or someone you know needs assistance, or if you'd like to volunteer with us, please don't hesitate to reach out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Get Help
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-blue-600 bg-white hover:bg-transparent hover:text-white transition-colors duration-200"
              >
                Volunteer
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;