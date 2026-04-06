import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-construction-500" />
              <span className="text-xl font-bold">Preethi Civil Works</span>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Building strong foundations since 2002. Your trusted partner for all construction and civil engineering needs in Chennai.
            </p>
            <div className="flex space-x-2">
              <div className="bg-construction-600 text-white px-3 py-1 text-xs font-medium rounded-full">
                Since 2002
              </div>
              <div className="bg-primary-600 text-white px-3 py-1 text-xs font-medium rounded-full">
                Chennai Based
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Our Founder', href: '/founder' },
                { name: 'Services', href: '/services' },
                { name: 'Materials & Labour', href: '/materials-labour' },
                { name: 'Clients', href: '/clients' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-neutral-300 hover:text-construction-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {[
                'House & Commercial Building',
                'Renovation & Alteration',
                'Equipment Rental',
                'Masonry Work',
                'Roofing Services',
                'Plumbing & Electrical',
              ].map((service) => (
                <li key={service}>
                  <span className="text-neutral-300 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-construction-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-neutral-300 text-sm">
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-construction-500 flex-shrink-0" />
                <p className="text-neutral-300 text-sm">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-construction-500 flex-shrink-0" />
                <p className="text-neutral-300 text-sm">info@preethicivilworks.com</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-construction-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-neutral-300 text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-neutral-300 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-400 text-sm">
              © 2024 Preethi Civil Works. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/blog" className="text-neutral-400 hover:text-construction-400 text-sm transition-colors duration-200">
                Blog
              </Link>
              <Link to="/testimonials" className="text-neutral-400 hover:text-construction-400 text-sm transition-colors duration-200">
                Testimonials
              </Link>
              <Link to="/contact" className="text-neutral-400 hover:text-construction-400 text-sm transition-colors duration-200">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;