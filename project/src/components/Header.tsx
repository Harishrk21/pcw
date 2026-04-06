import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Mock location for demo - replace with useLocation() in your actual code
  const location = { pathname: '/' };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Founder', href: '/founder' },
    { name: 'Services', href: '/services' },
    { name: 'Materials & Labour', href: '/materials-labour' },
    { name: 'Clients', href: '/clients' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@preetycivilworks.com</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>Chennai, Tamil Nadu</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-xl border-b border-gray-200 pt-0' 
          : 'bg-white/98 backdrop-blur-md shadow-lg pt-10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Enhanced Logo and Brand */}
            <a href="/" className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative h-16 w-16 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg border-2 border-orange-100 group-hover:border-orange-200 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white font-black text-2xl">P</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-orange-600 via-orange-700 to-orange-800 bg-clip-text tracking-tight">
                  PREETY
                </span>
                <span className="text-lg sm:text-xl font-bold text-gray-700 -mt-1 tracking-wide">
                  CIVIL WORKS
                </span>
                <span className="text-xs font-medium text-orange-600 uppercase tracking-widest -mt-1">
                  Building Excellence
                </span>
              </div>
            </a>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg ${
                    location.pathname === item.href
                      ? 'text-white bg-gradient-to-r from-orange-600 to-orange-700 shadow-lg transform scale-105'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50 hover:shadow-md'
                  }`}
                >
                  {item.name}
                  {location.pathname === item.href && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                  )}
                </a>
              ))}
            </nav>

            {/* Enhanced Mobile menu button */}
            <button
              className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Enhanced Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 rounded-b-2xl overflow-hidden">
              <div className="px-4 py-6 space-y-1 bg-gradient-to-b from-white to-gray-50">
                {navigation.map((item, index) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`block px-6 py-4 text-base font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      location.pathname === item.href
                        ? 'text-white bg-gradient-to-r from-orange-600 to-orange-700 shadow-lg'
                        : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50 hover:shadow-md'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>


    </>
  );
};

export default Header;