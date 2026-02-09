import { Bot, Zap, Shield, Brain, Globe, Code } from "lucide-react";

const featuresData = [
  {
    icon: <Bot className="w-10 h-10 text-purple-400" />,
    title: "Ask Anything",
    description: "Lets users quickly find answers to their questions without searching across multiple sources.",
  },
  {
    icon: <Zap className="w-10 h-10 text-yellow-400" />,
    title: "Improve Everyday",
    description: "The app uses natural language processing to understand user queries and provide accurate responses.",
  },
  {
    icon: <Globe className="w-10 h-10 text-blue-400" />,
    title: "Connect Everywhere",
    description: "Connect with the AI chatbot from anywhere, on any device, making it more accessible and convenient.",
  },
  {
    icon: <Code className="w-10 h-10 text-green-400" />,
    title: "Fast Coding",
    description: "Generate code snippets in seconds. Python, React, HTML, CSS—we support it all.",
  },
  {
    icon: <Shield className="w-10 h-10 text-red-400" />,
    title: "Secure & Private",
    description: "Your data is encrypted and never shared. We prioritize your privacy above all else.",
  },
  {
    icon: <Brain className="w-10 h-10 text-pink-400" />,
    title: "Advanced Learning",
    description: "Our model learns from your interactions to provide more personalized and relevant answers.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Chat Smarter, Not Harder
          </h2>
          <p className="text-slate-400 text-lg">
            Unleash the power of AI with features designed to boost your productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="mb-4 p-3 bg-slate-800/50 rounded-xl w-fit group-hover:bg-purple-500/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;