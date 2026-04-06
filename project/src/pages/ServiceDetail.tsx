import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle, Phone, MessageCircle } from 'lucide-react';

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  const services = {
    'house-commercial-building': {
      title: 'House & Commercial Building',
      description: 'Complete construction solutions for residential homes and commercial buildings with modern design and quality materials.',
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Residential Construction',
        'Commercial Buildings',
        'Modern Architecture',
        'Quality Materials',
        'Project Management',
        'Timely Completion'
      ],
      details: [
        'Complete end-to-end construction services for both residential and commercial projects',
        'Modern architectural designs that blend functionality with aesthetics',
        'Use of premium materials from trusted brands like Coromandel, L&T, and Chettinad Cement',
        'Experienced project management ensuring timely delivery',
        'Compliance with all local building codes and regulations',
        'Post-construction support and maintenance services'
      ]
    },
    'renovation-alteration': {
      title: 'Renovation & Alteration',
      description: 'Transform your existing spaces with expert renovation and alteration services tailored to your vision.',
      image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Home Renovation',
        'Space Optimization',
        'Interior Upgrades',
        'Structural Changes',
        'Modern Upgrades',
        'Value Enhancement'
      ],
      details: [
        'Complete home and office renovation services',
        'Space optimization to maximize functionality',
        'Modern interior upgrades and finishing',
        'Structural modifications and improvements',
        'Kitchen and bathroom renovations',
        'Addition of new rooms and extensions'
      ]
    },
    'equipment-rental': {
      title: 'Equipment Rental',
      description: 'Professional construction equipment rental services with well-maintained machinery and competitive rates.',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Heavy Machinery',
        'Construction Tools',
        'Flexible Rental',
        'Maintenance Support',
        'Operator Services',
        'Competitive Rates'
      ],
      details: [
        'Wide range of construction equipment available for rent',
        'Well-maintained machinery with regular servicing',
        'Flexible rental periods from daily to monthly',
        'Experienced operators available on request',
        'Delivery and pickup services included',
        'Competitive pricing with transparent terms'
      ]
    },
    'weathering-course': {
      title: 'Weathering Course',
      description: 'Essential weathering course installation to protect your building from moisture and weather damage.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Moisture Protection',
        'Weather Resistance',
        'Long-lasting Solutions',
        'Expert Installation',
        'Quality Materials',
        'Warranty Coverage'
      ],
      details: [
        'Professional weathering course installation',
        'Protection against moisture and water damage',
        'Use of high-quality waterproofing materials',
        'Expert application techniques for maximum effectiveness',
        'Long-term protection for your building structure',
        'Comprehensive warranty on all weathering work'
      ]
    },
    'flooring': {
      title: 'Flooring',
      description: 'Premium flooring solutions including tiles, marble, granite, and modern flooring materials.',
      image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Tile Installation',
        'Marble Flooring',
        'Granite Work',
        'Modern Materials',
        'Custom Designs',
        'Professional Finish'
      ],
      details: [
        'Wide variety of flooring options available',
        'Premium tiles, marble, and granite installation',
        'Modern flooring materials and techniques',
        'Custom design patterns and layouts',
        'Professional installation with perfect finishing',
        'Maintenance guidance and support'
      ]
    },
    'planning-architecture': {
      title: 'Planning & Architecture Design',
      description: 'Complete architectural planning and design services from concept to construction-ready drawings.',
      image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Free Planning',
        'Paid Design',
        'Modern Concepts',
        'Construction Drawings',
        '3D Visualization',
        'Approval Assistance'
      ],
      details: [
        'Free initial planning consultation',
        'Detailed architectural design services',
        'Modern and functional design concepts',
        'Complete construction-ready drawings',
        '3D visualization and rendering',
        'Assistance with approval processes'
      ]
    },
    'masonry': {
      title: 'Masonry',
      description: 'Expert masonry work including belt beams, lintels, AAC blocks, brickwork, columns, and base filling.',
      image: 'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'AAC Blocks',
        'Brickwork',
        'Columns',
        'Belt Beams',
        'Lintels',
        'Base Filling'
      ],
      details: [
        'Expert AAC block and traditional brickwork',
        'Construction of columns and structural elements',
        'Belt beam and lintel construction',
        'Professional base filling and preparation',
        'Quality mortar and binding materials',
        'Precise alignment and finishing'
      ]
    },
    'roofing': {
      title: 'Roofing',
      description: 'Durable and weather-resistant roofing solutions using quality materials and modern techniques.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'RCC Roofing',
        'Tile Roofing',
        'Waterproofing',
        'Insulation',
        'Repair Services',
        'Maintenance'
      ],
      details: [
        'RCC slab construction and roofing',
        'Traditional and modern tile roofing',
        'Complete waterproofing solutions',
        'Thermal insulation installation',
        'Roof repair and maintenance services',
        'Gutter and drainage systems'
      ]
    },
    'plumbing': {
      title: 'Plumbing',
      description: 'Complete plumbing services for residential and commercial properties with modern fixtures and fittings.',
      image: 'https://images.pexels.com/photos/8293691/pexels-photo-8293691.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Water Supply',
        'Drainage Systems',
        'Bathroom Fittings',
        'Pipe Installation',
        'Repair Services',
        'Modern Fixtures'
      ],
      details: [
        'Complete water supply system installation',
        'Drainage and sewage system setup',
        'Modern bathroom and kitchen fittings',
        'Quality pipe installation and connections',
        'Plumbing repair and maintenance',
        'Water heater and pump installations'
      ]
    },
    'electrical': {
      title: 'Electrical',
      description: 'Professional electrical services including wiring, panel installation, and modern electrical solutions.',
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'House Wiring',
        'Panel Installation',
        'LED Solutions',
        'Safety Systems',
        'Smart Home',
        'Maintenance'
      ],
      details: [
        'Complete house and office wiring',
        'Electrical panel and distribution setup',
        'Modern LED lighting solutions',
        'Safety systems and circuit protection',
        'Smart home electrical installations',
        'Electrical maintenance and repairs'
      ]
    },
    'painting': {
      title: 'Painting',
      description: 'Interior and exterior painting services with premium paints and professional application techniques.',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Interior Painting',
        'Exterior Painting',
        'Premium Paints',
        'Color Consultation',
        'Surface Preparation',
        'Finishing Work'
      ],
      details: [
        'Professional interior and exterior painting',
        'Premium quality paints and materials',
        'Expert color consultation and selection',
        'Thorough surface preparation',
        'Multiple coating applications',
        'Clean finishing and touch-up work'
      ]
    },
    'shuttering': {
      title: 'Shuttering',
      description: 'Professional shuttering services for concrete work with quality materials and precise execution.',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Concrete Forms',
        'Column Shuttering',
        'Beam Forms',
        'Slab Shuttering',
        'Quality Materials',
        'Precise Work'
      ],
      details: [
        'Professional concrete formwork services',
        'Column and beam shuttering',
        'Slab and foundation forms',
        'Quality shuttering materials',
        'Precise measurements and alignment',
        'Safe and efficient execution'
      ]
    },
    'plastering-finishing': {
      title: 'Plastering Finishing',
      description: 'Expert plastering and finishing work for smooth, durable surfaces ready for painting or tiling.',
      image: 'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Wall Plastering',
        'Ceiling Work',
        'Smooth Finish',
        'Ready for Paint',
        'Quality Materials',
        'Expert Application'
      ],
      details: [
        'Professional wall and ceiling plastering',
        'Smooth and even surface finishing',
        'Preparation for painting or tiling',
        'Quality plastering materials',
        'Expert application techniques',
        'Durable and long-lasting results'
      ]
    },
    'steps-parapet-walls': {
      title: 'Steps & Parapet Walls',
      description: 'Construction of durable steps and parapet walls with attention to safety and aesthetic appeal.',
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      features: [
        'Concrete Steps',
        'Safety Railings',
        'Parapet Walls',
        'Decorative Elements',
        'Safety Compliance',
        'Aesthetic Design'
      ],
      details: [
        'Durable concrete step construction',
        'Safety railings and handrails',
        'Parapet wall construction',
        'Decorative and functional elements',
        'Safety code compliance',
        'Aesthetic design integration'
      ]
    }
  };

  const service = slug ? services[slug as keyof typeof services] : null;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-primary-600 hover:text-primary-700">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{service.title} - Preethi Civil Works | Chennai Construction Services</title>
        <meta name="description" content={`${service.description} Expert ${service.title.toLowerCase()} services in Chennai by Preethi Civil Works since 2002.`} />
        <meta name="keywords" content={`${service.title.toLowerCase()} Chennai, construction services, civil works, ${service.features.join(', ').toLowerCase()}`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/40"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <Link
              to="/services"
              className="inline-flex items-center space-x-2 text-white hover:text-construction-300 mb-6 transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Services</span>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{service.title}</h1>
            <p className="text-xl text-neutral-200 max-w-3xl leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Service Overview</h2>
              <div className="space-y-4">
                {service.details.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-construction-600 flex-shrink-0 mt-0.5" />
                    <p className="text-neutral-700 leading-relaxed">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="animate-slide-up">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Key Features</h2>
              <div className="grid grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
                  <div key={index} className="bg-primary-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-primary-800">{feature}</h3>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-construction-50 rounded-lg">
                <h3 className="font-semibold text-construction-800 mb-4">Why Choose Us?</h3>
                <ul className="space-y-2 text-construction-700">
                  <li>• 22+ years of construction experience</li>
                  <li>• Quality materials from trusted brands</li>
                  <li>• Expert team and professional execution</li>
                  <li>• Transparent pricing and timely delivery</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
              Contact us today for a free consultation and detailed quote for your {service.title.toLowerCase()} project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-neutral-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <span>Get Free Quote</span>
              </Link>
              <div className="flex gap-3">
                <a
                  href="tel:+919876543210"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 px-6 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center space-x-2"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919876543210?text=Hello! I would like to inquire about your construction services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center space-x-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;