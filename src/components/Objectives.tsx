import React from 'react';
import { HandHeart, PawPrint, Users, Target, Heart, Shield, Home } from 'lucide-react';

const Objectives = () => {
  const mainObjectives = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Welfare & Community Upliftment",
      description: "Comprehensive programs for marginalized communities including healthcare, education, economic opportunities, and social empowerment initiatives.",
      details: [
        "Healthcare support and medical camps",
        "Educational assistance and scholarships", 
        "Economic empowerment and microfinance",
        "Skill development and vocational training",
        "Women empowerment programs",
        "Rural development initiatives"
      ],
      color: "blue",
      emoji: "🤝"
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Old Age Home Support & Elder Care",
      description: "Dedicated support for elderly citizens through food donations, clothing distribution, medical care, and companionship programs in old age homes.",
      details: [
        "Regular food donations to old age homes",
        "Clothing and essential items distribution",
        "Medical checkups and healthcare support",
        "Companionship and emotional support",
        "Recreation and entertainment activities",
        "Emergency assistance for elderly"
      ],
      color: "purple",
      emoji: "👴👵"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Cow Protection & Gau Seva",
      description: "Sacred cow protection programs including rescue operations, medical treatment, shelter facilities, and promoting traditional cow-based agriculture.",
      details: [
        "Cow rescue and rehabilitation operations",
        "Veterinary treatment and medical care",
        "Gau shala (cow shelter) management",
        "Organic farming and agriculture promotion",
        "Daily cow feeding programs",
        "Protection from slaughter and abuse"
      ],
      color: "emerald",
      emoji: "🐄"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Street Dog Care & Animal Welfare",
      description: "Comprehensive street dog care including rescue, medical treatment, vaccination, sterilization, and finding loving homes for abandoned animals.",
      details: [
        "Street dog rescue operations",
        "Vaccination and sterilization drives",
        "Medical treatment and emergency surgery",
        "Adoption and rehabilitation programs",
        "Animal feeding and nutrition initiatives",
        "Awareness about animal rights and protection"
      ],
      color: "orange",
      emoji: "🐕"
    },
    {
      icon: <HandHeart className="w-8 h-8" />,
      title: "Food & Clothing Distribution",
      description: "Regular distribution of food, clothing, and essential items to those in need, especially during emergencies and seasonal requirements.",
      details: [
        "Daily food distribution programs",
        "Clothing and blanket distribution",
        "Essential items for families in need",
        "Emergency relief during disasters",
        "Seasonal support (winter clothing)",
        "Nutrition programs for children"
      ],
      color: "red",
      emoji: "🍽️👕"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Non-Commercial Charitable Service",
      description: "Operating purely for charitable purposes without any profit motive, focusing on social impact and community welfare with full transparency.",
      details: [
        "Transparent financial operations",
        "No profit distribution policy",
        "Community-focused initiatives",
        "Ethical and legal compliance",
        "Regular auditing and reporting",
        "Volunteer-driven programs"
      ],
      color: "gray",
      emoji: "⚖️"
    }
  ];

  const organizationalCommitments = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Charitable Activities",
      description: "All our NGO activities are purely charitable and non-commercial in nature",
      color: "red"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Social Impact",
      description: "Focused on creating lasting positive change in society through comprehensive programs",
      color: "blue"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Community Service",
      description: "Dedicated to serving the community with integrity, transparency, and compassion",
      color: "emerald"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Legal Compliance",
      description: "Operating under Society Registration Act 1860 with full legal compliance and transparency",
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "from-blue-500 to-blue-600",
      emerald: "from-emerald-500 to-emerald-600", 
      orange: "from-orange-500 to-orange-600",
      purple: "from-purple-500 to-purple-600",
      red: "from-red-500 to-red-600",
      gray: "from-gray-500 to-gray-600"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getBgColorClasses = (color: string) => {
    const colorMap = {
      blue: "from-blue-50 to-blue-100 border-blue-200",
      emerald: "from-emerald-50 to-emerald-100 border-emerald-200",
      orange: "from-orange-50 to-orange-100 border-orange-200", 
      purple: "from-purple-50 to-purple-100 border-purple-200",
      red: "from-red-50 to-red-100 border-red-200",
      gray: "from-gray-50 to-gray-100 border-gray-200"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <section id="objectives" className="py-20 bg-gradient-to-br from-gray-50 via-emerald-50/30 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our NGO Objectives</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Our organization is committed to achieving specific goals that align with our mission of comprehensive social welfare, 
            community development, elder care, animal protection, and charitable service as outlined in our registration documents.
          </p>
        </div>
        
        {/* Main Objectives */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mainObjectives.map((objective, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${getBgColorClasses(objective.color)} p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
            >
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">{objective.emoji}</div>
                <div className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(objective.color)} rounded-full flex items-center justify-center mr-4 shadow-lg`}>
                  <div className="text-white">
                    {objective.icon}
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {objective.title}
              </h3>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                {objective.description}
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">Key Focus Areas:</h4>
                {objective.details.map((detail, detailIndex) => (
                  <div key={detailIndex} className="flex items-start gap-3">
                    <div className={`w-2 h-2 bg-gradient-to-r ${getColorClasses(objective.color)} rounded-full mt-2 flex-shrink-0`}></div>
                    <span className="text-sm text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Organizational Commitments */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
            <div className="text-4xl mr-3">🎯</div>
            Our NGO Commitments
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {organizationalCommitments.map((commitment, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(commitment.color)} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <div className="text-white">
                    {commitment.icon}
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{commitment.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{commitment.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Framework & Registration Details */}
        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 text-6xl">⚖️</div>
            <div className="absolute top-8 right-8 text-4xl">🐄</div>
            <div className="absolute bottom-4 left-8 text-5xl">🤝</div>
            <div className="absolute bottom-8 right-4 text-4xl">📋</div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-8xl opacity-5">👴👵</div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-6 text-center">Legal Framework & NGO Compliance</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold mb-4">Registration Details</h4>
                <ul className="space-y-2 text-emerald-100">
                  <li>• Registration Number: TRSOCO66080525000006</li>
                  <li>• Registered under: Society Registration Act 1860</li>
                  <li>• Date of Registration: May 4, 2025</li>
                  <li>• Category: Non-Government Social Welfare Organization</li>
                  <li>• Jurisdiction: District Level (Haldwani, Nainital)</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-4">NGO Operational Guidelines</h4>
                <ul className="space-y-2 text-emerald-100">
                  <li>• All activities are purely charitable and non-commercial</li>
                  <li>• No political, trade union, or commercial activities</li>
                  <li>• Focus on social welfare, elder care, and animal protection</li>
                  <li>• Transparent financial operations and regular auditing</li>
                  <li>• Regular compliance with NGO legal requirements</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-xl mb-6 opacity-90">
                Our NGO objectives are legally documented and we operate with full transparency, accountability, and commitment to social welfare.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-emerald-600 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Learn More About Our NGO Work
                </a>
                <a
                  href="#programs"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View Our Programs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Objectives;