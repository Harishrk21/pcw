import React, { useState } from 'react';
import { Filter, Search, Eye, ArrowRight, MapPin, Calendar, Building2, Home, Wrench, Hammer } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const categories = [
    { name: 'All Projects', icon: Building2, count: 48 },
    { name: 'House Construction', icon: Home, count: 15 },
    { name: 'Commercial Buildings', icon: Building2, count: 12 },
    { name: 'Renovation & Alteration', icon: Hammer, count: 8 },
    { name: 'Flooring', icon: Wrench, count: 6 },
    { name: 'Roofing', icon: Home, count: 4 },
    { name: 'Weathering Course', icon: Building2, count: 3 }
  ];

  const projects = [
    // House Construction Projects
    {
      id: 1,
      title: "Modern Villa Construction - T. Nagar",
      category: "House Construction",
      location: "T. Nagar, Chennai",
      date: "March 2024",
      description: "3-bedroom luxury villa with modern amenities and premium finishes",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      beforeImage: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      client: "Rajesh Kumar",
      area: "2,500 sq ft",
      duration: "8 months",
      featured: true
    },
    {
      id: 2,
      title: "Traditional Home Construction - Mylapore",
      category: "House Construction",
      location: "Mylapore, Chennai",
      date: "January 2024",
      description: "Traditional South Indian architecture with modern conveniences",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Meera Iyer",
      area: "1,800 sq ft",
      duration: "6 months"
    },
    {
      id: 3,
      title: "Duplex House Construction - Adyar",
      category: "House Construction",
      location: "Adyar, Chennai",
      date: "November 2023",
      description: "Contemporary duplex with spacious interiors and garden",
      image: "https://images.pexels.com/photos/323775/pexels-photo-323775.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Arjun Patel",
      area: "3,200 sq ft",
      duration: "10 months"
    },

    // Commercial Buildings
    {
      id: 4,
      title: "Esmech Equipments Manufacturing Facility",
      category: "Commercial Buildings",
      location: "Industrial Area, Chennai",
      date: "December 2023",
      description: "50,000 sq ft industrial facility with specialized equipment foundations",
      image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Esmech Equipments",
      area: "50,000 sq ft",
      duration: "14 months",
      featured: true
    },
    {
      id: 5,
      title: "Office Complex - Anna Nagar",
      category: "Commercial Buildings",
      location: "Anna Nagar, Chennai",
      date: "September 2023",
      description: "Modern office complex with premium amenities",
      image: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Corporate Client",
      area: "25,000 sq ft",
      duration: "12 months"
    },
    {
      id: 6,
      title: "Raja Tools Workshop Expansion",
      category: "Commercial Buildings",
      location: "Ambattur, Chennai",
      date: "August 2023",
      description: "Workshop facility expansion with modern infrastructure",
      image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Raja Tools",
      area: "15,000 sq ft",
      duration: "8 months"
    },

    // Renovation & Alteration
    {
      id: 7,
      title: "Heritage Home Restoration - Mylapore",
      category: "Renovation & Alteration",
      location: "Mylapore, Chennai",
      date: "October 2023",
      description: "Complete restoration of 80-year-old heritage property",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      beforeImage: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      client: "Heritage Society",
      area: "3,000 sq ft",
      duration: "6 months",
      featured: true
    },
    {
      id: 8,
      title: "Apartment Renovation - Velachery",
      category: "Renovation & Alteration",
      location: "Velachery, Chennai",
      date: "July 2023",
      description: "Complete interior renovation with modern design",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Private Client",
      area: "1,200 sq ft",
      duration: "3 months"
    },

    // Flooring Projects
    {
      id: 9,
      title: "Premium Marble Flooring - Luxury Villa",
      category: "Flooring",
      location: "Besant Nagar, Chennai",
      date: "February 2024",
      description: "Italian marble flooring installation with intricate patterns",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Luxury Home Owner",
      area: "4,000 sq ft",
      duration: "2 months"
    },
    {
      id: 10,
      title: "Industrial Flooring - SVS Precision Works",
      category: "Flooring",
      location: "Industrial Zone, Chennai",
      date: "June 2023",
      description: "Heavy-duty industrial flooring for precision manufacturing",
      image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "SVS Precision Works",
      area: "20,000 sq ft",
      duration: "4 months"
    },

    // Roofing Projects
    {
      id: 11,
      title: "Clay Tile Roofing - Traditional Home",
      category: "Roofing",
      location: "Thiruvanmiyur, Chennai",
      date: "May 2023",
      description: "Traditional clay tile roofing with modern waterproofing",
      image: "https://images.pexels.com/photos/323775/pexels-photo-323775.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Traditional Home Owner",
      area: "2,000 sq ft",
      duration: "1 month"
    },
    {
      id: 12,
      title: "Metal Sheet Roofing - Warehouse",
      category: "Roofing",
      location: "Guindy, Chennai",
      date: "April 2023",
      description: "Industrial metal sheet roofing with insulation",
      image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Warehouse Owner",
      area: "8,000 sq ft",
      duration: "2 months"
    },

    // Weathering Course
    {
      id: 13,
      title: "Weathering Course - Coastal Villa",
      category: "Weathering Course",
      location: "ECR, Chennai",
      date: "March 2023",
      description: "Specialized weathering course for coastal property protection",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      client: "Coastal Property Owner",
      area: "3,500 sq ft",
      duration: "3 weeks"
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'All Projects' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProjects = projects.filter(project => project.featured);

  const openLightbox = (project: any) => {
    setSelectedImage(project);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Project Gallery
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Showcasing 22 years of construction excellence across Chennai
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

      {/* Stats Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-orange-600 mb-2">22+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-gray-600">Quality Assurance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Highlighting our most prestigious and challenging construction projects that showcase our expertise and commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                  <button 
                    onClick={() => openLightbox(project)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="bg-white/90 p-3 rounded-full">
                      <Eye className="w-6 h-6 text-gray-900" />
                    </div>
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="mr-4">{project.location}</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{project.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>Client: {project.client}</span>
                    <span>Area: {project.area}</span>
                  </div>
                  
                  <button 
                    onClick={() => openLightbox(project)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter and Search Section */}
      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex items-center px-4 py-2 rounded-full font-medium transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent className="w-4 h-4 mr-2" />
                    {category.name}
                    <span className="ml-2 text-sm">({category.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 left-3">
                    <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <button 
                    onClick={() => openLightbox(project)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="bg-white/90 p-2 rounded-full">
                      <Eye className="w-5 h-5 text-gray-900" />
                    </div>
                  </button>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm leading-tight">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{project.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{project.date}</span>
                    <span>{project.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
          <div className="max-w-4xl w-full bg-white rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="w-full h-64 md:h-96 object-cover"
              />
              <button 
                onClick={closeLightbox}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {selectedImage.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{selectedImage.date}</span>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {selectedImage.title}
              </h2>
              
              <p className="text-gray-600 mb-4">
                {selectedImage.description}
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-900">Client:</span>
                  <p className="text-gray-600">{selectedImage.client}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Area:</span>
                  <p className="text-gray-600">{selectedImage.area}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Duration:</span>
                  <p className="text-gray-600">{selectedImage.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center mt-6">
                <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-gray-600">{selectedImage.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss your construction project and add it to our gallery of excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
              Schedule Site Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;