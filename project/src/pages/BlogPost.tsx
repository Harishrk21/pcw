import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Share2, Tag, Facebook, Twitter, Linkedin } from 'lucide-react';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // This would typically come from an API or CMS
  const blogPost = {
    id: 1,
    slug: "choose-construction-contractor-chennai",
    title: "How to Choose a Good Construction Contractor in Chennai",
    excerpt: "Finding the right construction contractor is crucial for your project's success. Learn the key factors to consider when selecting a contractor in Chennai.",
    content: `
      <p>Choosing the right construction contractor is one of the most critical decisions you'll make for your building project. In Chennai's competitive construction market, it's essential to know what to look for to ensure your project's success.</p>

      <h2>1. Experience and Track Record</h2>
      <p>Look for contractors with substantial experience in your type of project. At Preethi Civil Works, with over 22 years in the industry, we've completed more than 500 projects ranging from residential homes to commercial complexes.</p>

      <h3>What to Check:</h3>
      <ul>
        <li>Years of operation in Chennai</li>
        <li>Portfolio of completed projects</li>
        <li>Specialization in your project type</li>
        <li>Local market knowledge</li>
      </ul>

      <h2>2. Licensing and Insurance</h2>
      <p>Ensure your contractor has all necessary licenses and insurance coverage. This protects both you and the workers on your project.</p>

      <h3>Required Documentation:</h3>
      <ul>
        <li>Valid contractor's license</li>
        <li>Workers' compensation insurance</li>
        <li>General liability insurance</li>
        <li>Bonding certificates</li>
      </ul>

      <h2>3. Quality of Materials</h2>
      <p>The quality of materials used significantly impacts your project's durability and value. We exclusively use premium brands like Coromandel, L&T, and Chettinad Cement.</p>

      <h2>4. Client References and Reviews</h2>
      <p>Don't hesitate to ask for references from recent clients. A reputable contractor will gladly provide this information.</p>

      <h3>Questions to Ask References:</h3>
      <ul>
        <li>Was the project completed on time?</li>
        <li>Did the contractor stay within budget?</li>
        <li>How was the communication throughout the project?</li>
        <li>Would you hire them again?</li>
      </ul>

      <h2>5. Transparent Pricing</h2>
      <p>Look for contractors who provide detailed, written estimates. We offer both Material + Labour contracts and Labour-Only contracts to suit different project needs and budgets.</p>

      <h2>6. Communication and Professionalism</h2>
      <p>Choose a contractor who communicates clearly and professionally. They should be responsive to your questions and provide regular project updates.</p>

      <h2>7. Local Knowledge</h2>
      <p>Chennai's unique climate and local regulations require specific expertise. A local contractor understands monsoon construction challenges, soil conditions, and permit requirements.</p>

      <h2>Red Flags to Avoid</h2>
      <ul>
        <li>Door-to-door solicitation</li>
        <li>Requests for full payment upfront</li>
        <li>No written contract</li>
        <li>Unusually low bids</li>
        <li>No local references</li>
        <li>No permanent business address</li>
      </ul>

      <h2>Making Your Final Decision</h2>
      <p>Take time to evaluate all factors. The lowest bid isn't always the best choice. Consider experience, quality, reliability, and overall value.</p>

      <p>At Preethi Civil Works, we're committed to transparency, quality, and customer satisfaction. Our founder Vijay's vision of building strong foundations has guided us since 2002, making us Chennai's trusted construction partner.</p>

      <h2>Ready to Start Your Project?</h2>
      <p>If you're looking for a reliable construction contractor in Chennai, we'd love to discuss your project. Contact us for a free consultation and detailed quote.</p>
    `,
    image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop",
    author: "Vijay Kumar",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Construction Tips",
    tags: ["Construction", "Contractor Selection", "Chennai", "Building Tips"]
  };

  const relatedPosts = [
    {
      id: 2,
      slug: "aac-vs-brickwork-comparison",
      title: "AAC vs Brickwork: Which is Better?",
      image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      date: "March 10, 2024"
    },
    {
      id: 3,
      slug: "weathering-course-importance-chennai",
      title: "Why Weathering Course is Important",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      date: "March 5, 2024"
    },
    {
      id: 4,
      slug: "home-renovation-tips-chennai",
      title: "Complete Guide to Home Renovation",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      date: "February 28, 2024"
    }
  ];

  if (!blogPost) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-blue-600 hover:text-blue-700">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Blog
          </Link>
          
          <div className="mb-6">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {blogPost.category}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            {blogPost.title}
          </h1>
          
          <div className="flex flex-wrap items-center text-blue-200 gap-6 mb-8">
            <div className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              <span>{blogPost.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>{blogPost.date}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              <span>{blogPost.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="relative -mt-16 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <img 
            src={blogPost.image} 
            alt={blogPost.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
                style={{
                  lineHeight: '1.8',
                  color: '#374151'
                }}
              />
              
              {/* Tags */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center flex-wrap gap-2">
                  <Tag className="w-5 h-5 text-gray-500 mr-2" />
                  {blogPost.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Share Buttons */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Share this article:</span>
                  <div className="flex space-x-3">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors">
                      <Facebook className="w-5 h-5" />
                    </button>
                    <button className="bg-blue-400 hover:bg-blue-500 text-white p-2 rounded-full transition-colors">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-full transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="bg-gray-500 hover:bg-gray-600 text-white p-2 rounded-full transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* About Author */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">About the Author</h3>
                <div className="flex items-center mb-4">
                  <img 
                    src="https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop"
                    alt={blogPost.author}
                    className="w-16 h-16 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{blogPost.author}</p>
                    <p className="text-gray-600 text-sm">Founder & CEO</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">
                  With over 22 years of experience in construction, Vijay has led Preethi Civil Works to become Chennai's trusted construction partner.
                </p>
              </div>
              
              {/* CTA */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Need Expert Advice?</h3>
                <p className="text-gray-700 mb-4">
                  Get personalized consultation for your construction project.
                </p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                  Contact Us Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Posts */}
      <div className="py-16 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Related Articles
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map((post) => (
              <Link 
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Construction Project?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let our experienced team help bring your vision to life with quality construction services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Get Free Quote
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
              View Our Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;