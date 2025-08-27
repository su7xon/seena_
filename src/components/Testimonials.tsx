import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Community Member",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "NARAYANI SENA has been a blessing for our community. Their healthcare programs helped my family during a difficult time, and their compassionate approach made all the difference.",
      rating: 5
    },
    {
      name: "Dr. Rajesh Kumar",
      role: "Local Veterinarian",
      image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "Working with NARAYANI SENA on animal welfare projects has been incredibly rewarding. Their dedication to animal care and rescue operations is truly commendable.",
      rating: 5
    },
    {
      name: "Anita Devi",
      role: "Beneficiary",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "The educational support my children received through their programs has opened new doors for our family. We are forever grateful for their kindness and support.",
      rating: 5
    },
    {
      name: "Vikram Singh",
      role: "Volunteer",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "Volunteering with NARAYANI SENA has been one of the most fulfilling experiences of my life. The organization's transparency and genuine care for people is inspiring.",
      rating: 5
    },
    {
      name: "Sunita Rawat",
      role: "Local Teacher",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "Their educational initiatives have made a significant impact in our area. The way they support underprivileged children shows their commitment to building a better future.",
      rating: 5
    },
    {
      name: "Mohan Lal",
      role: "Community Elder",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      content: "In my 60 years, I have rarely seen an organization work with such dedication and honesty. NARAYANI SENA truly cares about the welfare of our community.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What People Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the community members, volunteers, and partners who have experienced our work firsthand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 relative">
              <div className="absolute top-4 right-4 text-blue-200">
                <Quote className="w-8 h-8" />
              </div>
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Share Your Story</h3>
            <p className="text-xl mb-6 opacity-90">
              Have you been impacted by our work? We'd love to hear from you and share your story.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;