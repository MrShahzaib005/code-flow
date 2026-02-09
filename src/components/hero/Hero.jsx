import { ChevronDown } from "lucide-react";
import React, { useEffect, useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { codeExamples } from "../../data/CodeExamples";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("App.jsx");

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative pt-[12rem] -mt-[5.25rem] overflow-hidden">
      {/* ^^^ NOTE: The video often uses these specific top margins to account for the fixed header */}

      {/* Background Gradient */}
      <div
        className="absolute inset-0 opacity-70 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
        }}
      />

      <div className="container relative z-2 px-6 lg:px-12 xl:px-16 2xl:px-20">
        {/* --- RESPONSIVE CONTAINER --- */}
        {/* flex-col = Stacked on Mobile */}
        {/* lg:flex-row = Side-by-side on Desktop */}
        {/* items-center = Vertically centers the text with the code block */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* LEFT SIDE: Text Content */}
          {/* LEFT SIDE: Text Content */}
          <div className="relative max-w-[800px] lg:max-w-[50%] flex-1 text-center lg:text-left z-10">
            {/* 1. Tech Background Grid (Subtle texture behind text) */}
            <div
              className="absolute -top-20 -left-20 w-[200%] h-[200%] opacity-[0.03] pointer-events-none z-[-1]"
              style={{
                backgroundImage:
                  "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            ></div>

            {/* 2. Main Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Explore the <br className="hidden lg:block" />
              Possibilities of&nbsp;
              <span className="relative whitespace-nowrap">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                  AI Chatting
                </span>
                {/* The "Brainwave" Curve Underline */}
                <svg
                  className="absolute w-full h-[12px] -bottom-2 left-0 text-purple-500 transform translate-y-2"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 10 Q50 20 100 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            {/* 3. Subtext */}
            <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Unleash the power of AI within Brainwave. Upgrade your
              productivity with the open AI chat app.
            </p>

            {/* 4. Upgraded Button Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="group relative px-8 py-4 bg-white text-black rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                <span>Get Started</span>
                {/* Icon that appears on hover */}
                <span className="absolute right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  →
                </span>
              </button>

              <button className="px-8 py-4 text-white rounded-2xl font-medium border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                View Demo
              </button>
            </div>

            {/* 5. "Trusted By" Mini Label (fills empty bottom space) */}
            <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs text-slate-500 uppercase tracking-widest">
                Powered by
              </span>
              <div className="flex gap-3 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Simple circles to represent logos if you don't have SVGs yet */}
                <div
                  className="w-6 h-6 rounded bg-blue-500/80"
                  title="React"
                ></div>
                <div
                  className="w-6 h-6 rounded bg-yellow-500/80"
                  title="JS"
                ></div>
                <div
                  className="w-6 h-6 rounded bg-cyan-500/80"
                  title="Tailwind"
                ></div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: The Code Window (Your Component) */}
          <div className="w-full lg:w-[50%] flex-1 relative">
            {/* Blobs are now relative to this column so they stay behind the code */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>

            {/* The IDE Box */}
            <div className="relative bg-n-8 border border-n-6 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm bg-gray-900/80">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="ml-2 text-xs font-code text-gray-400">
                    CodeFlow AI
                  </span>
                </div>
              </div>

              {/* Tabs & Code Body */}
              <div className="p-4 bg-n-7">
                <div className="flex gap-2 mb-4 overflow-x-auto">
                  {["App.jsx", "HERO.jsx", "Footer.jsx"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 text-xs font-code rounded-md border transition-all ${
                        activeTab === tab
                          ? "bg-purple-500/20 text-purple-100 border-purple-500/30"
                          : "bg-transparent text-gray-500 border-transparent hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Code Area with Fixed Height or Aspect Ratio */}
                <div className="h-[300px] overflow-auto text-sm font-code text-left">
                  <SyntaxHighlighter
                    language="javascript"
                    useInlineStyles={false}
                    customStyle={{
                      background: "transparent",
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    {codeExamples[activeTab]}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
