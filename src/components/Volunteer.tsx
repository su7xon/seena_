import React, { useState } from 'react';
import { Users, Clock, MapPin, Heart, CheckCircle, ArrowRight, Send, User } from 'lucide-react';

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    area: '',
    skills: '',
    availability: '',
    motivation: '',
    experience: '',
    age: '',
    occupation: ''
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
    
    alert('Thank you for your interest in volunteering! We will contact you soon to discuss opportunities.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      area: '',
      skills: '',
      availability: '',
      motivation: '',
      experience: '',
      age: '',
      occupation: ''
    });
    setIsSubmitting(false);
  };

  const volunteerOpportunities = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Outreach",
      description: "Help us connect with communities and identify those in need of support.",
      commitment: "4-6 hours/week",
      skills: "Communication, Empathy",
      activities: ["Door-to-door surveys", "Community meetings", "Awareness campaigns"],
      emoji: "🤝"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Cow Protection & Care",
      description: "Assist in cow rescue operations, feeding, and basic care activities.",
      commitment: "6-8 hours/week", 
      skills: "Animal handling, Patience",
      activities: ["Cow feeding programs", "Shelter maintenance", "Medical assistance"],
      emoji: "🐄"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Street Dog Care",
      description: "Help with street dog rescue, feeding, and rehabilitation programs.",
      commitment: "5-7 hours/week",
      skills: "Animal care, Compassion",
      activities: ["Dog rescue operations", "Feeding drives", "Vaccination camps"],
      emoji: "🐕"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Educational Support",
      description: "Teach children, conduct literacy programs, and provide educational assistance.",
      commitment: "3-5 hours/week",
      skills: "Teaching, Subject knowledge",
      activities: ["Tutoring sessions", "Adult literacy", "Educational material distribution"],
      emoji: "📚"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Event Organization",
      description: "Help organize community events, fundraisers, and awareness campaigns.",
      commitment: "Flexible",
      skills: "Organization, Planning",
      activities: ["Event planning", "Logistics coordination", "Volunteer management"],
      emoji: "🎪"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Healthcare Support",
      description: "Assist in medical camps and health awareness programs.",
      commitment: "4-6 hours/week",
      skills: "Healthcare knowledge, Empathy",
      activities: ["Medical camp assistance", "Health screenings", "Medicine distribution"],
      emoji: "🏥"
    }
  ];

  const benefits = [
    "Make a meaningful impact in your community and animal welfare",
    "Develop new skills and gain valuable experience in social work",
    "Meet like-minded people and build strong community networks",
    "Receive volunteer certificates and recognition for your service",
    "Flexible scheduling to fit your lifestyle and commitments",
    "Comprehensive training and ongoing support provided",
    "Opportunity to work directly with animals (cows and dogs)",
    "Personal satisfaction from helping those in need"
  ];

  const membershipTypes = [
    {
      type: "Honorary Member",
      description: "Volunteer-based membership for active participants",
      commitment: "Regular volunteer activities",
      benefits: ["Volunteer certificate", "Recognition events", "Training programs"]
    },
    {
      type: "Life Time Member", 
      description: "Long-term commitment to the organization",
      commitment: "Ongoing support and involvement",
      benefits: ["Lifetime recognition", "Leadership opportunities", "Special events access"]
    }
  ];

  return (
    <section id="volunteer" className="py-20 bg-gradient-to-br from-gray-50 via-emerald-50/30 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Volunteer With Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our team of dedicated volunteers and be part of the positive change we're creating in our community. 
            Help us serve people and care for animals with compassion and dedication.
          </p>
        </div>

        {/* Volunteer Opportunities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {volunteerOpportunities.map((opportunity, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <div className="text-white">
                    {opportunity.icon}
                  </div>
                </div>
                <div className="text-3xl">{opportunity.emoji}</div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{opportunity.title}</h3>
              <p className="text-gray-600 mb-4">{opportunity.description}</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Time Commitment:</span>
                  <span className="font-medium text-gray-900">{opportunity.commitment}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Skills Needed:</span>
                  <span className="font-medium text-gray-900">{opportunity.skills}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="font-semibold text-gray-900 mb-2">Activities Include:</h4>
                <ul className="space-y-1">
                  {opportunity.activities.map((activity, actIndex) => (
                    <li key={actIndex} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Benefits & Membership */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <div className="flex items-center mb-6">
                <div className="text-3xl mr-3">🌟</div>
                <h3 className="text-3xl font-bold text-gray-900">Why Volunteer With Us?</h3>
              </div>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <div className="flex items-center mb-6">
                <div className="text-3xl mr-3">👥</div>
                <h3 className="text-2xl font-bold text-blue-900">Membership Types</h3>
              </div>
              <div className="space-y-6">
                {membershipTypes.map((membership, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-blue-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{membership.type}</h4>
                    <p className="text-gray-600 mb-3">{membership.description}</p>
                    <div className="text-sm text-gray-700 mb-3">
                      <strong>Commitment:</strong> {membership.commitment}
                    </div>
                    <div>
                      <strong className="text-sm text-gray-700">Benefits:</strong>
                      <ul className="mt-1 space-y-1">
                        {membership.benefits.map((benefit, bIndex) => (
                          <li key={bIndex} className="text-sm text-gray-600 flex items-center">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">🐄🐕</div>
                <h4 className="text-xl font-semibold text-emerald-800">Special Focus: Animal Care</h4>
              </div>
              <p className="text-emerald-700 mb-4">
                As part of our core mission, we have special volunteer opportunities for those passionate about animal welfare. 
                Join our dedicated teams working with cows and street dogs.
              </p>
              <div className="flex items-center text-emerald-600">
                <span className="font-medium">Make a difference in animal lives</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          </div>

          {/* Volunteer Application Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-center mb-6">
              <div className="text-3xl mr-3">📝</div>
              <h3 className="text-3xl font-bold text-gray-900">Volunteer Application</h3>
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
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your age"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  placeholder="Your complete address"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-2">
                    Occupation
                  </label>
                  <input
                    type="text"
                    id="occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your occupation"
                  />
                </div>
                <div>
                  <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Volunteer Area *
                  </label>
                  <select
                    id="area"
                    name="area"
                    required
                    value={formData.area}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select an area</option>
                    <option value="community">Community Outreach</option>
                    <option value="cow-care">Cow Protection & Care</option>
                    <option value="dog-care">Street Dog Care</option>
                    <option value="education">Educational Support</option>
                    <option value="events">Event Organization</option>
                    <option value="healthcare">Healthcare Support</option>
                    <option value="any">Any Area</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                  Skills & Experience
                </label>
                <textarea
                  id="skills"
                  name="skills"
                  rows={3}
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="Tell us about your relevant skills and experience..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                ></textarea>
              </div>

              <div>
                <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                  Availability
                </label>
                <input
                  type="text"
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  placeholder="e.g., Weekends, Evenings, 5 hours/week"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 mb-2">
                  Why do you want to volunteer with us?
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  rows={4}
                  value={formData.motivation}
                  onChange={handleInputChange}
                  placeholder="Share your motivation for volunteering with NARAYANI SENA..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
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
                    Submitting Application...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Volunteer Application
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;