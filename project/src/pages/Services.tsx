import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'House & Commercial Building',
      slug: 'house-commercial-building',
      description: 'Complete construction solutions for residential homes and commercial buildings with modern design and quality materials.',
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Residential Construction', 'Commercial Buildings', 'Modern Architecture', 'Quality Materials']
    },
    {
      title: 'Renovation & Alteration',
      slug: 'renovation-alteration',
      description: 'Transform your existing spaces with expert renovation and alteration services tailored to your vision.',
      image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Home Renovation', 'Space Optimization', 'Interior Upgrades', 'Structural Changes']
    },
    {
      title: 'Equipment Rental',
      slug: 'equipment-rental',
      description: 'Professional construction equipment rental services with well-maintained machinery and competitive rates.',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Heavy Machinery', 'Construction Tools', 'Flexible Rental', 'Maintenance Support']
    },
    {
      title: 'Weathering Course',
      slug: 'weathering-course',
      description: 'Essential weathering course installation to protect your building from moisture and weather damage.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Moisture Protection', 'Weather Resistance', 'Long-lasting Solutions', 'Expert Installation']
    },
    {
      title: 'Flooring',
      slug: 'flooring',
      description: 'Premium flooring solutions including tiles, marble, granite, and modern flooring materials.',
      image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Tile Installation', 'Marble Flooring', 'Granite Work', 'Modern Materials']
    },
    {
      title: 'Planning & Architecture Design',
      slug: 'planning-architecture',
      description: 'Complete architectural planning and design services from concept to construction-ready drawings.',
      image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Free Planning', 'Paid Design', 'Modern Concepts', 'Construction Drawings']
    },
    {
      title: 'Masonry',
      slug: 'masonry',
      description: 'Expert masonry work including belt beams, lintels, AAC blocks, brickwork, columns, and base filling.',
      image: 'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['AAC Blocks', 'Brickwork', 'Columns', 'Belt Beams']
    },
    {
      title: 'Roofing',
      slug: 'roofing',
      description: 'Durable and weather-resistant roofing solutions using quality materials and modern techniques.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['RCC Roofing', 'Tile Roofing', 'Waterproofing', 'Insulation']
    },
    {
      title: 'Plumbing',
      slug: 'plumbing',
      description: 'Complete plumbing services for residential and commercial properties with modern fixtures and fittings.',
      image: 'https://images.pexels.com/photos/8293691/pexels-photo-8293691.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Water Supply', 'Drainage Systems', 'Bathroom Fittings', 'Pipe Installation']
    },
    {
      title: 'Electrical',
      slug: 'electrical',
      description: 'Professional electrical services including wiring, panel installation, and modern electrical solutions.',
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['House Wiring', 'Panel Installation', 'LED Solutions', 'Safety Systems']
    },
    {
      title: 'Painting',
      slug: 'painting',
      description: 'Interior and exterior painting services with premium paints and professional application techniques.',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Interior Painting', 'Exterior Painting', 'Premium Paints', 'Color Consultation']
    },
    {
      title: 'Shuttering',
      slug: 'shuttering',
      description: 'Professional shuttering services for concrete work with quality materials and precise execution.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Concrete Forms', 'Column Shuttering', 'Beam Forms', 'Slab Shuttering']
    },
    {
      title: 'Plastering Finishing',
      slug: 'plastering-finishing',
      description: 'Expert plastering and finishing work for smooth, durable surfaces ready for painting or tiling.',
      image: 'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Wall Plastering', 'Ceiling Work', 'Smooth Finish', 'Ready for Paint']
    },
    {
      title: 'Steps & Parapet Walls',
      slug: 'steps-parapet-walls',
      description: 'Construction of durable steps and parapet walls with attention to safety and aesthetic appeal.',
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      features: ['Concrete Steps', 'Safety Railings', 'Parapet Walls', 'Decorative Elements']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Construction Services - Preethi Civil Works | Chennai Construction Company</title>
        <meta name="description" content="Comprehensive construction services by Preethi Civil Works Chennai - Residential building, commercial construction, renovation, masonry, roofing, plumbing, electrical & more." />
        <meta name="keywords" content="construction services Chennai, residential building Chennai, commercial construction, renovation services, masonry work, roofing services Chennai" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Construction Services</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive construction solutions for residential and commercial projects in Chennai with over 22 years of expertise
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up">
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="bg-primary-100 text-primary-700 px-2 py-1 text-xs font-medium rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center space-x-2 text-construction-600 hover:text-construction-700 font-medium transition-colors duration-200"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Why Choose Our Services?
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              With over two decades of experience, we deliver exceptional quality and value in every project
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Quality Materials',
                description: 'Premium materials from Coromandel, L&T, and Chettinad Cement'
              },
              {
                title: 'Expert Team',
                description: '22+ years of construction experience and skilled craftsmanship'
              },
              {
                title: 'Flexible Contracts',
                description: 'Material + Labour or Labour-Only contract options'
              },
              {
                title: 'Timely Delivery',
                description: 'On-time project completion with transparent communication'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center animate-slide-up">
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">{benefit.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
              Get expert consultation and a detailed quote for your construction needs. Let's discuss your project today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-neutral-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="tel:+919876543210"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl"
              >
                Call: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;