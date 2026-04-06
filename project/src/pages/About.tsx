import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Building2, Users, Award, Target } from 'lucide-react';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Preethi Civil Works | Construction Company Chennai Since 2002</title>
        <meta name="description" content="Learn about Preethi Civil Works - Chennai's trusted construction company since 2002. Founded by Vijay, we deliver quality residential and commercial construction services." />
        <meta name="keywords" content="about Preethi Civil Works, construction company Chennai history, Vijay founder, civil engineering Chennai" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Preethi Civil Works</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Building Chennai's future with over two decades of construction excellence and unwavering commitment to quality
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Our Journey Since 2002
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Preethi Civil Works was founded in 2002 by Vijay with a simple yet powerful vision: to provide Chennai with reliable, high-quality construction services that stand the test of time. What started as a small civil works company has grown into one of Chennai's most trusted construction partners.
              </p>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Over the past 22+ years, we have completed more than 500 projects across Chennai, ranging from residential homes to large commercial buildings. Our commitment to quality, transparency, and customer satisfaction has earned us the trust of over 300 satisfied clients.
              </p>
              <Link
                to="/founder"
                className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
              >
                <span>Meet Our Founder</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="animate-slide-up">
              <img
                src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Preethi Civil Works construction site"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Our Mission</h3>
              <p className="text-lg text-neutral-600 leading-relaxed">
                To deliver exceptional construction services that exceed our clients' expectations while maintaining the highest standards of quality, safety, and professionalism. We strive to build lasting relationships through transparent communication and reliable project execution.
              </p>
            </div>
            <div className="animate-slide-up">
              <div className="bg-construction-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-construction-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Our Vision</h3>
              <p className="text-lg text-neutral-600 leading-relaxed">
                To be Chennai's leading construction company, recognized for our innovation, quality craftsmanship, and commitment to sustainable building practices. We envision a future where every structure we build contributes positively to the community and environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              These fundamental principles guide every decision we make and every project we undertake
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'We never compromise on quality, using only premium materials and proven construction techniques.',
                icon: Award
              },
              {
                title: 'Transparency',
                description: 'Clear communication and honest pricing ensure our clients always know what to expect.',
                icon: CheckCircle
              },
              {
                title: 'Reliability',
                description: 'Our clients trust us to deliver on time, within budget, and exactly as promised.',
                icon: Building2
              },
              {
                title: 'Customer Focus',
                description: 'Every project is tailored to our client\'s unique needs and requirements.',
                icon: Users
              }
            ].map((value, index) => (
              <div key={index} className="text-center animate-slide-up">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">{value.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <img
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Construction quality materials"
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                What Sets Us Apart
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Premium Materials',
                    description: 'We exclusively use quality materials from trusted brands like Coromandel, L&T, and Chettinad Cement.'
                  },
                  {
                    title: 'Flexible Contracts',
                    description: 'Choose from Material + Labour contracts or Labour-Only contracts based on your preferences.'
                  },
                  {
                    title: 'Experienced Team',
                    description: 'Our skilled craftsmen have decades of experience in all aspects of construction and civil works.'
                  },
                  {
                    title: 'Complete Solutions',
                    description: 'From planning and design to final finishing touches, we handle every aspect of your project.'
                  },
                  {
                    title: 'Local Expertise',
                    description: 'Deep understanding of Chennai\'s climate, regulations, and construction requirements.'
                  }
                ].map((point, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <CheckCircle className="h-6 w-6 text-construction-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">{point.title}</h3>
                      <p className="text-neutral-600">{point.description}</p>
                    </div>
                  </div>
                ))}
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
              Ready to Work With Us?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
              Experience the Preethi Civil Works difference. Contact us today for a free consultation and discover why we're Chennai's preferred construction partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-neutral-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl"
              >
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;