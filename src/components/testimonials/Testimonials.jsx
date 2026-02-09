import React from "react";

const testimonialsData = [
  {
    name: "Sarah Jenkins",
    role: "Senior Developer",
    company: "TechFlow",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    quote: "CodeFlow AI completely changed how I tackle complex algorithms. It's like having a senior engineer constantly available to pair program with.",
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    company: "Innovate Inc",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "The speed at which we can now prototype features is insane. What used to take two days now takes two hours. Absolutely game-changing.",
  },
  {
    name: "Jessica Lee",
    role: "Freelance Designer",
    company: "Creative Studio",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote: "I was skeptical about AI tools, but the design suggestions and code snippets are surprisingly accurate. It understands context better than any other tool.",
  },
  {
    name: "David Ross",
    role: "CTO",
    company: "StartupX",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
    quote: "We've cut our development costs by 40% since integrating CodeFlow into our workflow. The ROI was evident within the first week.",
  },
  {
    name: "Emily White",
    role: "Frontend Dev",
    company: "WebWizards",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    quote: "The syntax highlighting and real-time error checking in the chat interface make it so easy to debug on the fly. Highly recommended.",
  },
  {
    name: "James Wilson",
    role: "Data Scientist",
    company: "DataCorp",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    quote: "Finally, an AI that handles Python data libraries correctly. It's become an essential part of my daily data analysis toolkit.",
  },
];

const Testimonials = () => {
  return (
    // IMPORTANT: The id="testimonials" is what makes your Navbar link work!
    <section id="testimonials" className="py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Innovators</span>
          </h2>
          <p className="text-lg text-slate-400">
            Join thousands of developers and teams who are building the future with CodeFlow AI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote Icon Decoration */}
              <div className="text-blue-500 text-4xl font-serif mb-4 opacity-50">"</div>
              
              <p className="text-slate-300 mb-6 leading-relaxed">
                {testimonial.quote}
              </p>
              
              {/* User Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-slate-800"
                />
                <div>
                  <h4 className="text-white font-medium">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">
                    {testimonial.role} @ {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;