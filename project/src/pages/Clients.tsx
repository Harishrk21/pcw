import React from 'react';
import { Building2, Factory, Wrench, Star, ArrowRight, CheckCircle } from 'lucide-react';

const Clients: React.FC = () => {
  const clients = [
    {
      name: "Esmech Equipments",
      industry: "Equipment Manufacturing",
      project: "Industrial Facility Construction",
      description: "Complete construction of a 50,000 sq ft manufacturing facility with specialized equipment foundations and industrial-grade flooring.",
      services: ["Foundation Work", "Industrial Flooring", "Structural Construction", "Electrical Installation"],
      icon: Factory,
      color: "blue",
      testimonial: "Preethi Civil Works delivered our manufacturing facility on time and within budget. Their attention to detail in industrial construction is exceptional."
    },
    {
      name: "Raja Tools",
      industry: "Tool Manufacturing",
      project: "Workshop Expansion & Renovation",
      description: "Expansion and modernization of existing workshop facilities including new production areas and upgraded electrical systems.",
      services: ["Building Expansion", "Renovation", "Electrical Upgrades", "Weathering Course"],
      icon: Wrench,
      color: "green",
      testimonial: "The team's expertise in industrial renovation helped us expand our operations without disrupting our ongoing production."
    },
    {
      name: "SVS Precision Works",
      industry: "Precision Manufacturing",
      project: "Clean Room Construction",
      description: "Specialized construction of precision manufacturing facility with clean room standards and advanced HVAC systems.",
      services: ["Specialized Construction", "HVAC Installation", "Precision Flooring", "Quality Control Systems"],
      icon: Building2,
      color: "purple",
      testimonial: "Their understanding of precision manufacturing requirements resulted in a facility that exceeds our operational needs."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Trusted by Industry Leaders
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Building success stories with Chennai's leading businesses since 2002
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Become Our Client
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-lg text-gray-600">Projects Completed</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-lg text-gray-600">Happy Clients</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">22+</div>
              <div className="text-lg text-gray-600">Years Experience</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-lg text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Clients Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Featured Clients
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover how we've helped leading businesses achieve their construction goals with innovative solutions and exceptional quality.
            </p>
          </div>

          <div className="space-y-12">
            {clients.map((client, index) => {
              const IconComponent = client.icon;
              const colorClasses = {
                blue: "from-blue-50 to-blue-100 text-blue-600 bg-blue-500",
                green: "from-green-50 to-green-100 text-green-600 bg-green-500",
                purple: "from-purple-50 to-purple-100 text-purple-600 bg-purple-500"
              };
              
              return (
                <div key={index} className={`bg-gradient-to-br ${colorClasses[client.color as keyof typeof colorClasses]} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow`}>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="flex items-center mb-6">
                        <div className={`w-16 h-16 ${colorClasses[client.color as keyof typeof colorClasses].split(' ')[3]} rounded-full flex items-center justify-center mr-4`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">{client.name}</h3>
                          <p className={`text-sm font-medium ${colorClasses[client.color as keyof typeof colorClasses].split(' ')[2]}`}>
                            {client.industry}
                          </p>
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-semibold text-gray-900 mb-3">{client.project}</h4>
                      <p className="text-gray-700 mb-6">{client.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {client.services.map((service, serviceIndex) => (
                          <div key={serviceIndex} className="flex items-center text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-sm">{service}</span>
                          </div>
                        ))}
                      </div>
                      
                      <button className={`${colorClasses[client.color as keyof typeof colorClasses].split(' ')[3]} hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-opacity flex items-center`}>
                        View Case Study
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-current" />
                          ))}
                        </div>
                        <span className="ml-2 text-gray-600 font-medium">5.0</span>
                      </div>
                      <p className="text-gray-700 italic mb-4">"{client.testimonial}"</p>
                      <div className="border-t pt-4">
                        <p className="font-semibold text-gray-900">{client.name}</p>
                        <p className="text-sm text-gray-600">Project Manager</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Client Logos Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Leading Companies
            </h2>
            <p className="text-lg text-gray-600">
              Join our growing list of satisfied clients across various industries
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 items-center">
            <div className="bg-gray-100 p-8 rounded-lg flex items-center justify-center h-24 hover:bg-gray-200 transition-colors">
              <span className="text-lg font-bold text-gray-600">Esmech Equipments</span>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg flex items-center justify-center h-24 hover:bg-gray-200 transition-colors">
              <span className="text-lg font-bold text-gray-600">Raja Tools</span>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg flex items-center justify-center h-24 hover:bg-gray-200 transition-colors">
              <span className="text-lg font-bold text-gray-600">SVS Precision Works</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Companies Choose Us
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our commitment to excellence and customer satisfaction has made us the preferred construction partner for businesses across Chennai.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Assurance</h3>
              <p className="text-gray-600">
                Rigorous quality control processes ensure every project meets the highest standards of construction excellence.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Industry Expertise</h3>
              <p className="text-gray-600">
                Deep understanding of industrial and commercial construction requirements across various sectors.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Focus</h3>
              <p className="text-gray-600">
                Personalized service and dedicated project management ensure your specific needs are always met.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss how we can help bring your construction project to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;