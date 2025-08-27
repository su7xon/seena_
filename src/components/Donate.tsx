import React, { useState } from 'react';
import { Heart, CreditCard, Smartphone, Building, Gift, Users, PawPrint, GraduationCap } from 'lucide-react';

const Donate = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');

  const predefinedAmounts = [500, 1000, 2500, 5000, 10000];

  const donationCategories = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Welfare",
      description: "Support our community development and welfare programs",
      color: "blue"
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: "Animal Care",
      description: "Help us rescue and care for animals in need",
      color: "emerald"
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Education Support",
      description: "Fund educational programs and scholarships",
      color: "orange"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "General Fund",
      description: "Support all our programs and initiatives",
      color: "purple"
    }
  ];

  const impactExamples = [
    { amount: 500, impact: "Provides school supplies for 5 children" },
    { amount: 1000, impact: "Feeds 20 street animals for a month" },
    { amount: 2500, impact: "Sponsors a healthcare camp for 50 people" },
    { amount: 5000, impact: "Supports a family's basic needs for 3 months" },
    { amount: 10000, impact: "Funds a complete animal rescue operation" }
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
    <section id="donate" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Make a Donation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your generous contribution helps us continue our mission of serving the community and caring for those in need.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Donation Form */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Choose Your Contribution</h3>
            
            {/* Donation Type */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">Donation Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDonationType('one-time')}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    donationType === 'one-time'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-semibold">One-time</div>
                  <div className="text-sm opacity-75">Single donation</div>
                </button>
                <button
                  onClick={() => setDonationType('monthly')}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    donationType === 'monthly'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-semibold">Monthly</div>
                  <div className="text-sm opacity-75">Recurring donation</div>
                </button>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">Select Amount (₹)</label>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {predefinedAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                      selectedAmount === amount
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    ₹{amount.toLocaleString()}
                  </button>
                ))}
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Enter custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Impact Display */}
            {(selectedAmount || customAmount) && (
              <div className="mb-8 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <h4 className="font-semibold text-emerald-800 mb-2">Your Impact</h4>
                <p className="text-emerald-700">
                  {impactExamples.find(example => 
                    example.amount === (selectedAmount || parseInt(customAmount))
                  )?.impact || "Your contribution will make a meaningful difference in our community."}
                </p>
              </div>
            )}

            {/* Payment Methods */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">Payment Method</label>
              <div className="space-y-3">
                <div className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <CreditCard className="w-6 h-6 text-gray-600 mr-3" />
                  <span>Credit/Debit Card</span>
                </div>
                <div className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <Smartphone className="w-6 h-6 text-gray-600 mr-3" />
                  <span>UPI / Digital Wallet</span>
                </div>
                <div className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <Building className="w-6 h-6 text-gray-600 mr-3" />
                  <span>Net Banking</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Donate Now
            </button>

            <p className="text-sm text-gray-600 mt-4 text-center">
              Your donation is secure and helps us continue our mission of serving the community.
            </p>
          </div>

          {/* Donation Categories & Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Where Your Money Goes</h3>
              <div className="space-y-4">
                {donationCategories.map((category, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
                    <div className="flex items-center mb-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${getColorClasses(category.color)} rounded-full flex items-center justify-center mr-4`}>
                        <div className="text-white">
                          {category.icon}
                        </div>
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900">{category.title}</h4>
                    </div>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Ways to Help */}
            <div className="bg-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Other Ways to Help</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Gift className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-800">In-Kind Donations</h4>
                    <p className="text-blue-700 text-sm">Donate clothes, food, medical supplies, or educational materials.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-800">Volunteer Your Time</h4>
                    <p className="text-blue-700 text-sm">Join our volunteer programs and contribute your skills and time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-800">Spread Awareness</h4>
                    <p className="text-blue-700 text-sm">Share our mission with friends and family to expand our reach.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Benefits */}
            <div className="bg-emerald-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-emerald-900 mb-4">Tax Benefits</h3>
              <p className="text-emerald-700 mb-4">
                As a registered charitable organization under Section 80G, your donations are eligible for tax deductions as per Indian Income Tax Act.
              </p>
              <div className="text-sm text-emerald-600">
                <p>Registration No: TRSOCO66080525000006</p>
                <p>All donations will receive proper receipts for tax purposes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;