import React from 'react';
import { Heart, Mail, MapPin, FileText } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              {/* Peacock Feather Logo */}
              <Logo size="md" className="filter brightness-0 invert" />
              <div>
                <h3 className="text-2xl font-bold">NARAYANI SENA</h3>
                <p className="text-xl text-emerald-300">नारायणी सेना</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              A registered charitable organization dedicated to social welfare and community development. 
              We work tirelessly to uplift weaker sections of society and provide care for animals, especially cows and street dogs.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <FileText className="w-4 h-4" />
              <span>Registration: TRSOCO66080525000006</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-emerald-300">
              <span>🐄🐕</span>
              <span>Caring for all living beings with compassion</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-emerald-300 transition-colors">About Us</a></li>
              <li><a href="#objectives" className="text-gray-300 hover:text-emerald-300 transition-colors">Our Objectives</a></li>
              <li><a href="#leadership" className="text-gray-300 hover:text-emerald-300 transition-colors">Leadership</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-emerald-300 transition-colors">Services</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-emerald-300 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-gray-400" />
                <p className="text-gray-300 text-sm">
                  8/392 Heera nagar,<br />
                  Haldwani, Nainital,<br />
                  Uttarakhand
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <a 
                  href="mailto:narayanisenauk@gmail.com"
                  className="text-gray-300 hover:text-emerald-300 transition-colors text-sm"
                >
                  narayanisenauk@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 NARAYANI SENA. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-gray-400 text-sm mt-4 md:mt-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for social welfare and animal care</span>
              <span className="ml-2">🐄🤝</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;