import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  ArrowRight, 
  CheckCircle, 
  Star, 
  Building2, 
  Users, 
  Trophy, 
  Clock,
  Hammer,
  Shield,
  Award
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      title: 'House & Commercial Building',
      description: 'Complete construction solutions for residential and commercial projects',
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      link: '/services/house-commercial-building'
    },
    {
      title: 'Renovation & Alteration',
      description: 'Transform your existing spaces with expert renovation services',
      image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      link: '/services/renovation-alteration'
    },
    {
      title: 'Masonry Work',
      description: 'Professional masonry services including AAC blocks, bricks, and columns',
      image: 'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      link: '/services/masonry'
    },
    {
      title: 'Roofing Services',
      description: 'Durable and weather-resistant roofing solutions',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      link: '/services/roofing'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'T. Nagar, Chennai',
      rating: 5,
      text: 'Excellent work quality and timely completion. Vijay sir and his team delivered exactly what was promised.'
    },
    {
      name: 'Priya Sharma',
      location: 'Anna Nagar, Chennai',
      rating: 5,
      text: 'Professional approach and attention to detail. Our house renovation was completed without any issues.'
    },
    {
      name: 'Karthik Raman',
      location: 'Velachery, Chennai',
      rating: 5,
      text: 'Trustworthy contractor with fair pricing. Would definitely recommend for any construction work.'
    }
  ];

  const stats = [
    { icon: Building2, label: 'Projects Completed', value: '500+' },
    { icon: Users, label: 'Happy Clients', value: '300+' },
    { icon: Trophy, label: 'Years Experience', value: '22+' },
    { icon: Clock, label: 'Always On Time', value: '100%' }
  ];

  return (
    <>
      <Helmet>
        <title>Preethi Civil Works - Premier Construction Company in Chennai Since 2002</title>
        <meta name="description" content="Preethi Civil Works - Leading construction company in Chennai since 2002. Expert residential & commercial construction, renovation, masonry, roofing, plumbing & electrical services." />
        <meta name="keywords" content="construction company Chennai, civil works contractor, renovation expert Chennai, cement contractors, labour contract services, construction Chennai" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Construction site in Chennai"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/40"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Building Strong
              <span className="text-construction-400 block">Foundations</span>
              <span className="text-2xl md:text-3xl lg:text-4xl font-medium text-neutral-200">Since 2002</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-neutral-200">
              Chennai's trusted construction partner for over two decades. Expert residential and commercial construction, renovation, and civil engineering services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                className="bg-construction-600 hover:bg-construction-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Our Services</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-neutral-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl"
              >
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white animate-slide-up">
                <stat.icon className="h-12 w-12 mx-auto mb-4 text-construction-300" />
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Crafting Excellence in Construction Since 2002
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Founded by Vijay, Preethi Civil Works has been Chennai's trusted construction partner for over two decades. We specialize in residential and commercial construction, renovation, and comprehensive civil engineering services.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'Quality materials from trusted brands like Coromandel, L&T, and Chettinad Cement',
                  'Expert team with 22+ years of construction experience',
                  'Complete project management from planning to execution',
                  'Transparent pricing with material + labour or labour-only contracts'
                ].map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-construction-600 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{point}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="animate-slide-up">
              <img
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Construction team at work"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Our Expert Services
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              From residential homes to commercial buildings, we provide comprehensive construction solutions tailored to your needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                  <Link
                    to={service.link}
                    className="inline-flex items-center space-x-2 text-construction-600 hover:text-construction-700 font-medium transition-colors duration-200"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center space-x-2"
            >
              <Hammer className="h-5 w-5" />
              <span>View All Services</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-lg text-neutral-600">
              Don't just take our word for it - hear from our satisfied clients across Chennai
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                  <div className="text-sm text-neutral-600">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200"
            >
              <span>Read More Testimonials</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Why Choose Preethi Civil Works?
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              With over two decades of experience, we've built our reputation on quality, reliability, and customer satisfaction.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Quality Assurance',
                description: 'We use only premium materials from trusted brands like Coromandel, L&T, and Chettinad Cement to ensure lasting quality.'
              },
              {
                icon: Clock,
                title: 'Timely Delivery',
                description: 'Our experienced project management ensures your construction projects are completed on time, every time.'
              },
              {
                icon: Award,
                title: 'Expert Craftsmanship',
                description: 'With 22+ years of experience, our skilled team delivers exceptional workmanship that exceeds expectations.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center animate-slide-up">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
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
              Ready to Start Your Construction Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
              Get a free consultation and quote for your construction needs. Let's build something amazing together.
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
                Call Now: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;