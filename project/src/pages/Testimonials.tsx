import React, { useState } from 'react';
import { Star, Quote, ArrowLeft, ArrowRight, MapPin, Calendar } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      location: "T. Nagar, Chennai",
      project: "Residential Villa Construction",
      rating: 5,
      date: "March 2024",
      testimonial: "Preethi Civil Works transformed our dream home into reality. Vijay sir's attention to detail and commitment to quality is remarkable. The team completed our 3-bedroom villa on time and within budget. Every aspect from foundation to finishing was handled with utmost professionalism.",
      image: "https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      projectImage: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: 2,
      name: "Priya Sharma",
      location: "Adyar, Chennai",
      project: "Office Building Renovation",
      rating: 5,
      date: "January 2024",
      testimonial: "Outstanding work on our office renovation project! The team managed the entire process without disrupting our business operations. The quality of materials used and craftsmanship exceeded our expectations. Highly recommend for commercial projects.",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      projectImage: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: 3,
      name: "Arjun Patel",
      location: "Velachery, Chennai",
      project: "Apartment Complex Construction",
      rating: 5,
      date: "November 2023",
      testimonial: "We chose Preethi Civil Works for our 20-unit apartment complex, and it was the best decision. Their project management skills and quality control processes are exceptional. Every unit was delivered with perfect finishing and on schedule.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      projectImage: "https://images.pexels.com/photos/323775/pexels-photo-323775.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: 4,
      name: "Meera Iyer",
      location: "Mylapore, Chennai",
      project: "Heritage Home Restoration",
      rating: 5,
      date: "September 2023",
      testimonial: "Restoring our 80-year-old heritage home required special expertise. Preethi Civil Works understood the delicate nature of the project and preserved the original character while upgrading the structure. Truly professional and caring approach.",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      projectImage: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: 5,
      name: "Suresh Krishnan",
      location: "Anna Nagar, Chennai",
      project: "Industrial Warehouse",
      rating: 5,
      date: "July 2023",
      testimonial: "Excellent work on our 25,000 sq ft warehouse project. The team's understanding of industrial construction requirements and their ability to deliver on tight deadlines is commendable. Will definitely work with them again for future projects.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      projectImage: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              What Our Clients Say
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Real stories from satisfied customers across Chennai
            </p>
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>
                <span className="text-2xl font-bold">4.9/5</span>
              </div>
              <div className="text-blue-100">|</div>
              <div className="text-lg">
                <span className="font-bold">500+</span> Happy Customers
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Testimonial Carousel */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 md:p-12 shadow-xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <Quote className="w-12 h-12 text-blue-600 mr-4" />
                    <div className="flex text-yellow-400">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
                    "{currentTestimonial.testimonial}"
                  </blockquote>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex items-center">
                      <img 
                        src={currentTestimonial.image} 
                        alt={currentTestimonial.name}
                        className="w-12 h-12 rounded-full mr-4 object-cover"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-lg">{currentTestimonial.name}</p>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="mr-4">{currentTestimonial.location}</span>
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{currentTestimonial.date}</span>
                        </div>
                        <p className="text-blue-600 font-medium">{currentTestimonial.project}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <img 
                    src={currentTestimonial.projectImage} 
                    alt={currentTestimonial.project}
                    className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                </div>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-colors"
            >
              <ArrowRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* All Testimonials Grid */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Customer Reviews
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Browse through all our customer testimonials and see why we're Chennai's trusted construction partner.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <div className="flex items-center text-gray-600 text-sm">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{testimonial.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm">{testimonial.date}</span>
                </div>
                
                <p className="text-blue-600 font-medium text-sm mb-3">{testimonial.project}</p>
                <p className="text-gray-700 text-sm leading-relaxed">{testimonial.testimonial}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Customers Trust Us
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">22+</div>
              <div className="text-lg text-gray-600">Years of Excellence</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-lg text-gray-600">Projects Completed</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
              <div className="text-lg text-gray-600">Client Satisfaction</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">4.9★</div>
              <div className="text-lg text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Share Your Success Story?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of satisfied customers who chose Preethi Civil Works for their construction needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;