import React from 'react';
import { Heart, Users, Shield, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background video with overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/80 to-blue-700/90 z-10"></div>
        <video 
          src="/bg.mp4"
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating elements representing NGO activities */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse">🐄</div>
        <div className="absolute top-40 right-20 text-4xl opacity-30 animate-bounce">🤝</div>
        <div className="absolute bottom-40 left-20 text-5xl opacity-25 animate-pulse">🐕</div>
        <div className="absolute bottom-20 right-10 text-4xl opacity-20 animate-bounce">❤️</div>
        <div className="absolute top-32 left-1/3 text-4xl opacity-25 animate-pulse">👴👵</div>
        <div className="absolute bottom-32 right-1/3 text-4xl opacity-20 animate-bounce">🍽️</div>
        <div className="absolute top-1/2 left-16 text-3xl opacity-30 animate-pulse">👕</div>
        <div className="absolute top-1/2 right-16 text-3xl opacity-25 animate-bounce">🏥</div>
      </div>
      
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="mb-8 animate-fade-in">
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
            <span className="text-sm font-medium">Registered NGO - TRSOCO66080525000006</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
              NARAYANI SENA
            </span>
          </h1>
          <p className="text-2xl md:text-3xl font-medium mb-4 text-emerald-100">
            नारायणी सेना
          </p>
          <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed mb-6">
            Comprehensive NGO services: Social welfare, elder care, cow protection, street dog care, food & clothing distribution
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-3xl mx-auto">
            <p className="text-lg text-emerald-100">
              "Serving humanity, protecting animals, and caring for elders with compassion and dedication"
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <Heart className="w-6 h-6 text-red-400" />
            <span className="text-lg font-medium">Social Welfare</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-2xl">👴👵</span>
            <span className="text-lg font-medium">Elder Care</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-2xl">🐄</span>
            <span className="text-lg font-medium">Cow Protection</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-2xl">🐕</span>
            <span className="text-lg font-medium">Street Dog Care</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-2xl">🍽️</span>
            <span className="text-lg font-medium">Food Distribution</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-2xl">👕</span>
            <span className="text-lg font-medium">Clothing Donation</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <a
            href="#about"
            className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Learn About Our NGO Work
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#volunteer"
            className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Join Our Cause
            <Users className="ml-2 w-5 h-5" />
          </a>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-12">
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">500+</div>
            <div className="text-emerald-200 text-sm flex items-center justify-center gap-1">
              <Users className="w-4 h-4" />
              Lives Impacted
            </div>
          </div>
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">50+</div>
            <div className="text-emerald-200 text-sm flex items-center justify-center gap-1">
              <span>🐄🐕</span>
              Animals Rescued
            </div>
          </div>
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">100+</div>
            <div className="text-emerald-200 text-sm flex items-center justify-center gap-1">
              <span>👴👵</span>
              Elders Supported
            </div>
          </div>
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">25+</div>
            <div className="text-emerald-200 text-sm flex items-center justify-center gap-1">
              <Heart className="w-4 h-4" />
              NGO Programs
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-4xl mx-auto">
          <div className="text-sm text-emerald-200 space-y-2">
            <p className="font-semibold">NGO Registration Details:</p>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div>
                <p>Registration No: TRSOCO66080525000006</p>
                <p>Registered under: Society Registration Act 1860</p>
                <p>Date of Registration: May 4, 2025</p>
              </div>
              <div>
                <p>Location: Haldwani, Nainital, Uttarakhand</p>
                <p>Category: Non-Government Social Welfare</p>
                <p>Services: Comprehensive NGO Programs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;