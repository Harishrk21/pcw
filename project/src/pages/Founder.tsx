import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Award, Users, Target, Building2 } from 'lucide-react';
import vijayImage from '../assets/vijay_founder.jpeg'; // adjust path if you're in a nested folder

const Founder = () => {
  return (
    <>
      <Helmet>
        <title>Meet Our Founder Vijay - Preethi Civil Works | Construction Expert Since 2002</title>
        <meta name="description" content="Meet Vijay, founder of Preethi Civil Works. Leading Chennai's construction industry since 2002 with expertise in residential & commercial building projects." />
        <meta name="keywords" content="Vijay founder Preethi Civil Works, construction expert Chennai, civil engineering professional, building contractor Chennai" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Founder</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              The visionary behind Preethi Civil Works - building Chennai's future with passion, expertise, and unwavering commitment to quality
            </p>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="relative">
                <img
  src={vijayImage}
  alt="Vijay - Founder of Preethi Civil Works"
  className="rounded-lg shadow-xl w-full max-w-md mx-auto"
/>

                <div className="absolute -bottom-6 -right-6 bg-construction-600 text-white p-4 rounded-lg shadow-lg">
                  <div className="text-2xl font-bold">22+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Mr.Vijay S
                <span className="block text-xl text-construction-600 font-medium mt-2">
                  Founder & Managing Director
                </span>
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                With over two decades of experience in the construction industry, Vijay founded Preethi Civil Works in 2002 with a simple yet powerful vision: to provide Chennai with reliable, high-quality construction services that stand the test of time.
              </p>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Starting from humble beginnings, Vijay's commitment to excellence, transparent business practices, and customer satisfaction has transformed Preethi Civil Works into one of Chennai's most trusted construction companies. His hands-on approach and attention to detail ensure that every project meets the highest standards of quality and craftsmanship.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-medium">
                  Civil Engineering Expert
                </div>
                <div className="bg-construction-100 text-construction-700 px-4 py-2 rounded-full font-medium">
                  Project Management
                </div>
                <div className="bg-neutral-100 text-neutral-700 px-4 py-2 rounded-full font-medium">
                  Quality Assurance
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey & Philosophy */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              The Journey & Philosophy
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              From a small civil works company to Chennai's trusted construction partner
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Early Vision</h3>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                In 2002, Vijay recognized the need for a construction company that prioritized quality over quick profits. He started Preethi Civil Works with the belief that every building should be constructed to last generations, not just decades.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                His early focus on using premium materials from trusted brands like Coromandel, L&T, and Chettinad Cement set the foundation for the company's reputation for excellence.
              </p>
            </div>
            <div className="animate-slide-up">
              <div className="bg-construction-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-construction-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Core Philosophy</h3>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                "Quality is not an accident; it is always the result of intelligent effort." This philosophy drives every decision at Preethi Civil Works. Vijay believes that transparent communication, fair pricing, and uncompromising quality are the pillars of sustainable business.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                His commitment to continuous learning and adopting modern construction techniques ensures that clients receive the best of traditional craftsmanship combined with contemporary innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Milestones */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Achievements & Milestones
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Over two decades of building excellence and customer satisfaction
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                number: '500+',
                title: 'Projects Completed',
                description: 'Residential and commercial buildings across Chennai'
              },
              {
                icon: Users,
                number: '300+',
                title: 'Satisfied Clients',
                description: 'Long-term relationships built on trust and quality'
              },
              {
                icon: Award,
                number: '22+',
                title: 'Years of Excellence',
                description: 'Consistent quality and service since 2002'
              },
              {
                icon: Target,
                number: '100%',
                title: 'Client Satisfaction',
                description: 'Commitment to exceeding expectations every time'
              }
            ].map((achievement, index) => (
              <div key={index} className="text-center animate-slide-up">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <achievement.icon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-construction-600 mb-2">{achievement.number}</div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{achievement.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Approach */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <img
                src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Construction site management"
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Leadership Approach
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Vijay's hands-on leadership style ensures that every project receives personal attention and oversight. He believes in leading by example and maintains direct involvement in all major project decisions.
              </p>
              <div className="space-y-4">
                {[
                  {
                    title: 'Quality First Mindset',
                    description: 'Every material selection and construction technique is personally reviewed to ensure it meets our high standards.'
                  },
                  {
                    title: 'Team Development',
                    description: 'Continuous training and skill development for all team members to stay updated with modern construction practices.'
                  },
                  {
                    title: 'Client Partnership',
                    description: 'Building long-term relationships through transparent communication and reliable project delivery.'
                  },
                  {
                    title: 'Innovation Adoption',
                    description: 'Embracing new technologies and methods while maintaining the reliability of proven techniques.'
                  }
                ].map((approach, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-construction-600 w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">{approach.title}</h3>
                      <p className="text-neutral-600 text-sm">{approach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Message */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-50 to-construction-50 p-8 md:p-12 rounded-lg animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">A Personal Message</h2>
              <div className="w-24 h-1 bg-construction-600 mx-auto"></div>
            </div>
            <blockquote className="text-lg text-neutral-700 leading-relaxed italic text-center mb-6">
              "When I started Preethi Civil Works in 2002, my goal was simple: to build structures that would stand strong for generations. Today, after completing over 500 projects, I'm proud to say that our commitment to quality and customer satisfaction remains unchanged. Every project we undertake is a testament to our values and a step towards building a better Chennai."
            </blockquote>
            <div className="text-center">
              <div className="text-xl font-semibold text-neutral-900">Vijay</div>
              <div className="text-construction-600 font-medium">Founder & Managing Director</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-construction-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Work With Our Expert Team?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
              Experience the Preethi Civil Works difference under Vijay's expert guidance. Contact us today for a personal consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-neutral-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/about"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl"
              >
                Learn About Our Company
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Founder;