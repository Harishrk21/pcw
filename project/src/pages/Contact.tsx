import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const services = [
    'House & Commercial Building',
    'Renovation & Alteration',
    'Equipment Rental',
    'Weathering Course',
    'Flooring',
    'Planning & Architecture Design',
    'Masonry',
    'Roofing',
    'Plumbing',
    'Electrical',
    'Painting',
    'Shuttering',
    'Plastering Finishing',
    'Steps & Parapet Walls'
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Preethi Civil Works | Get Free Construction Quote Chennai</title>
        <meta name="description" content="Contact Preethi Civil Works for free construction quotes in Chennai. Call +91 98765 43210 or fill our contact form. Expert construction services since 2002." />
        <meta name="keywords" content="contact Preethi Civil Works, construction quote Chennai, civil works contractor contact, construction consultation Chennai" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Ready to start your construction project? Get in touch with us for a free consultation and detailed quote
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="animate-slide-up">
              <h2 className="text-3xl font-bold text-neutral-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Call Us</h3>
                    <p className="text-neutral-600">+91 98765 43210</p>
                    <p className="text-sm text-neutral-500">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-construction-100 p-3 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-construction-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">WhatsApp</h3>
                    <p className="text-neutral-600">+91 98765 43210</p>
                    <p className="text-sm text-neutral-500">Quick response guaranteed</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Email</h3>
                    <p className="text-neutral-600">info@preethicivilworks.com</p>
                    <p className="text-sm text-neutral-500">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-construction-100 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-construction-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Location</h3>
                    <p className="text-neutral-600">Chennai, Tamil Nadu, India</p>
                    <p className="text-sm text-neutral-500">Serving all areas of Chennai</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Working Hours</h3>
                    <p className="text-neutral-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-neutral-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-8 p-6 bg-neutral-50 rounded-lg">
                <h3 className="font-semibold text-neutral-900 mb-4">Quick Actions</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+919876543210"
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg text-center"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919876543210?text=Hello! I would like to inquire about your construction services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-up">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Request Free Quote</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-2">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                      placeholder="Tell us about your project requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                  </button>
                </form>

                <div className="mt-6 p-4 bg-construction-50 rounded-lg">
                  <p className="text-sm text-construction-700">
                    <strong>Free Consultation:</strong> We provide free site visits and project consultations for all inquiries in Chennai.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Service Area</h2>
            <p className="text-lg text-neutral-600">
              We proudly serve all areas of Chennai and surrounding regions
            </p>
          </div>
          
          <div className="bg-neutral-300 h-96 rounded-lg flex items-center justify-center animate-slide-up">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-neutral-500 mx-auto mb-4" />
              <p className="text-neutral-600 font-medium">Interactive Map</p>
              <p className="text-sm text-neutral-500">Google Maps Integration</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;