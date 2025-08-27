import React from 'react';
import { Users, PawPrint, GraduationCap, Heart, Home, Utensils, Shield, Shirt, Baby, TreePine } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Welfare & Community Development",
      description: "Comprehensive support programs for marginalized communities including healthcare, education, livelihood support, and social empowerment initiatives.",
      image: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Healthcare camps & medical assistance", "Skill development & vocational training", "Financial assistance & microfinance", "Legal aid & counseling services", "Women empowerment programs", "Rural development initiatives"],
      emoji: "🤝"
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Old Age Home Support & Elder Care",
      description: "Dedicated care and support for elderly citizens through food donations, clothing distribution, medical care, and companionship programs.",
      image: "https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Regular food donations & nutritious meals", "Clothing & essential items distribution", "Medical checkups & healthcare support", "Companionship & emotional support", "Recreation & entertainment activities", "Emergency assistance for elderly"],
      emoji: "👴👵"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Cow Protection & Gau Seva",
      description: "Sacred cow protection programs including rescue operations, medical treatment, shelter facilities, and promoting traditional cow-based agriculture.",
      image: "https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Cow rescue & rehabilitation", "Veterinary treatment & medical care", "Gau shala (cow shelter) management", "Organic farming promotion", "Cow feeding programs", "Protection from slaughter"],
      emoji: "🐄"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Street Dog Care & Animal Welfare",
      description: "Comprehensive street dog care including rescue, medical treatment, vaccination, sterilization, and finding loving homes for abandoned animals.",
      image: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Street dog rescue operations", "Vaccination & sterilization drives", "Medical treatment & surgery", "Adoption & rehabilitation programs", "Animal feeding initiatives", "Awareness about animal rights"],
      emoji: "🐕"
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Education & Child Development",
      description: "Educational initiatives to empower children and adults with knowledge, skills, and opportunities for a better future through comprehensive learning programs.",
      image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Free education & school supplies", "Scholarship programs", "Adult literacy classes", "Digital literacy training", "Career guidance & counseling", "Special education for disabled children"],
      emoji: "📚"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Healthcare & Medical Services",
      description: "Free medical camps, health awareness programs, emergency medical assistance, and preventive healthcare services for underserved communities.",
      image: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Free medical camps", "Health screenings & checkups", "Medicine distribution", "Emergency medical assistance", "Health awareness campaigns", "Mental health support"],
      emoji: "🏥"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Food Security & Nutrition",
      description: "Regular food distribution programs, community kitchens, and nutrition initiatives to address hunger and malnutrition in vulnerable communities.",
      image: "https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Daily food distribution", "Community kitchen operations", "Nutrition programs for children", "Emergency food relief", "Anganwadi support", "Mid-day meal programs"],
      emoji: "🍽️"
    },
    {
      icon: <Shirt className="w-8 h-8" />,
      title: "Clothing & Essential Items Distribution",
      description: "Regular distribution of clothes, blankets, and essential items to those in need, especially during winter months and emergency situations.",
      image: "https://images.pexels.com/photos/6646919/pexels-photo-6646919.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Winter clothing distribution", "Blanket distribution drives", "School uniform assistance", "Essential items for families", "Emergency clothing relief", "Dignity kits for women"],
      emoji: "👕"
    },
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Women & Child Welfare",
      description: "Specialized programs for women empowerment, child protection, maternal health, and creating safe spaces for vulnerable women and children.",
      image: "https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Women empowerment workshops", "Child protection services", "Maternal health programs", "Self-help group formation", "Skill training for women", "Childcare support"],
      emoji: "👩‍👧‍👦"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Disaster Relief & Emergency Response",
      description: "Rapid response to natural disasters, emergencies, and crisis situations providing immediate aid, shelter, and rehabilitation support.",
      image: "https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Emergency relief operations", "Disaster preparedness training", "Temporary shelter arrangements", "Emergency medical aid", "Rehabilitation support", "Community resilience building"],
      emoji: "🚨"
    },
    {
      icon: <TreePine className="w-8 h-8" />,
      title: "Environmental Conservation",
      description: "Environmental protection initiatives including tree plantation, waste management, water conservation, and promoting sustainable living practices.",
      image: "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Tree plantation drives", "Waste management programs", "Water conservation projects", "Clean energy promotion", "Environmental awareness", "Sustainable agriculture"],
      emoji: "🌱"
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Housing & Shelter Support",
      description: "Providing housing assistance, shelter for homeless, and supporting families in building safe and secure homes through various housing schemes.",
      image: "https://images.pexels.com/photos/8134848/pexels-photo-8134848.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Temporary shelter for homeless", "Housing construction assistance", "Home repair & renovation", "Slum rehabilitation support", "Emergency accommodation", "Housing scheme guidance"],
      emoji: "🏠"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-gradient-to-br from-gray-50 via-emerald-50/30 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Programs & Services
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Comprehensive NGO initiatives designed to address various social challenges and create meaningful impact in our communities. 
            From social welfare and cow protection to elder care and environmental conservation.
          </p>
        </div>

        {/* Featured Programs - Top 3 */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Core Focus Areas</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.slice(0, 3).map((program, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-2 border-emerald-200">
                <div className="relative overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                      <div className="text-emerald-600">
                        {program.icon}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="text-4xl">{program.emoji}</div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">{program.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Services:</h4>
                    {program.features.slice(0, 4).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start text-sm text-gray-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-3 rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Other Programs */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.slice(3).map((program, index) => (
            <div key={index + 3} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100">
              <div className="relative overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="text-emerald-600">
                      {program.icon}
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="text-3xl">{program.emoji}</div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>
                
                <div className="space-y-2">
                  {program.features.slice(0, 4).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-3 rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 text-6xl">🐄</div>
              <div className="absolute top-8 right-8 text-4xl">🤝</div>
              <div className="absolute bottom-4 left-8 text-5xl">❤️</div>
              <div className="absolute bottom-8 right-4 text-4xl">🏠</div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-8xl opacity-5">👴👵</div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Support Our NGO Programs</h3>
              <p className="text-xl mb-6 opacity-90">
                Your contribution helps us expand our reach and impact more lives through our comprehensive social welfare, 
                cow protection, elder care, and community development programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#donate"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-emerald-600 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Donate Now
                </a>
                <a
                  href="#volunteer"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Volunteer With Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;