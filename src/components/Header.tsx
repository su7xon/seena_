import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Impact', href: '#impact' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Volunteer', href: '#volunteer' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-3">
                {/* Peacock Feather Logo */}
                <Logo size="md" />
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
                    NARAYANI SENA
                  </h1>
                  <p className="text-xs text-emerald-600 -mt-1 font-medium">नारायणी सेना</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-emerald-700 px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-emerald-50 rounded-md relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
              <a
                href="/admin"
                className="text-gray-500 hover:text-blue-600 px-2 py-1 text-xs font-medium transition-all duration-200 hover:bg-blue-50 rounded-md border border-gray-300 hover:border-blue-300"
              >
                Admin
              </a>
            </div>
          </div>

          <div className="hidden lg:block">
            <a
              href="#donate"
              className="group relative inline-flex items-center justify-center px-5 py-2 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white font-bold rounded-full text-sm hover:from-orange-600 hover:via-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 border-2 border-white/20"
            >
              <Heart className="w-3 h-3 mr-1.5 animate-pulse" />
              <span className="relative z-10">Donate Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            </a>
          </div>
          
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-emerald-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200 rounded-b-lg shadow-lg">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-emerald-700 block px-3 py-2 text-base font-medium rounded-md hover:bg-emerald-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="/admin"
                className="text-gray-500 hover:text-blue-600 block px-2 py-1 text-xs font-medium rounded-md border border-gray-300 hover:border-blue-300 hover:bg-blue-50 mb-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin Login
              </a>
              <a
                href="#donate"
                className="group relative inline-flex items-center justify-center w-full px-4 py-2 mt-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white font-bold rounded-full text-sm hover:from-orange-600 hover:via-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-2 border-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart className="w-3 h-3 mr-1.5 animate-pulse" />
                <span className="relative z-10">Donate Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;