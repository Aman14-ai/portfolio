import { ArrowRight, Code2, Download, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import React from "react";

const Hero = ({ isDark, isLoaded }: { isDark: boolean; isLoaded: boolean }) => {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Animated Background - Simplified for mobile */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 md:w-72 md:h-72 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-96 md:h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Grid Pattern */}
        <div
          className={`absolute inset-0 opacity-30 ${
            isDark
              ? "bg-gradient-to-b from-slate-900/50 to-transparent"
              : "bg-gradient-to-b from-slate-100/50 to-transparent"
          }`}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${
                isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"
              } 1px, transparent 0)`,
              backgroundSize: "30px 30px",
            }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Status Badge - Simplified for mobile */}
            <div className="flex items-center justify-center sm:justify-start space-x-3 mb-6 sm:mb-8">
              <div className="flex items-center space-x-2 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span
                  className={`text-xs sm:text-sm font-medium ${
                    isDark ? "text-green-400" : "text-green-600"
                  }`}
                >
                  Available for work
                </span>
              </div>
            </div>

            {/* Main Content - Stacked for mobile */}
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-16 items-center max-lg:mt-12">
              <div className="lg:col-span-7 space-y-6 sm:space-y-8 order-2 lg:order-1">
                <div className="space-y-4 sm:space-y-6">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black leading-tight sm:leading-none text-center lg:text-left">
                    <span
                      className={`block ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Aman
                    </span>
                    <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                      Kumar
                    </span>
                    <span
                      className={`block ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      Choudhary
                    </span>
                  </h1>

                  <div className="space-y-3 sm:space-y-4 text-center lg:text-left">
                    <p
                      className={`text-xl sm:text-2xl lg:text-3xl font-light ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Senior Full Stack Developer
                    </p>
                    <p
                      className={`text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      Crafting exceptional digital experiences through
                      innovative code, cutting-edge design, and strategic
                      thinking.
                    </p>
                  </div>
                </div>

                {/* CTA Buttons - Centered on mobile */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <button className="group px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                    <span>Lets Collaborate</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    href="/resume.pdf"
                    download={true}
                    target="_blank"
                    className="group"
                  >
                    <button
                      className={`px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold border-2 transition-all duration-300 flex items-center space-x-2 hover:scale-105 ${
                        isDark
                          ? "border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-900"
                          : "border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                      }`}
                    >
                      <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>Resume</span>
                    </button>
                  </Link>
                </div>

                {/* Social Links - Centered on mobile */}
                <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-6 pt-6 sm:pt-8">
                  {[
                    {
                      icon: <Github className="w-5 h-5 sm:w-6 sm:h-6" />,
                      href: "https://github.com/Aman14-ai",
                      label: "GitHub",
                    },
                    {
                      icon: <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />,
                      href: "https://www.linkedin.com/in/aman-kumar-356075293/",
                      label: "LinkedIn",
                    },
                    {
                      icon: <Code2 className="w-5 h-5 sm:w-6 sm:h-6" />,
                      href: "https://leetcode.com/u/aman14-ai/",
                      label: "Email",
                    },
                  ].map((social, index) => (
                    <a
                    target="_blank"
                      key={index}
                      href={social.href}
                      className={`p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                        isDark
                          ? "bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900"
                      }`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Profile Card - Moved to top on mobile */}
              <div className="lg:col-span-5 relative order-1 lg:order-2 mb-8 lg:mb-0">
                <div className="relative w-full max-w-xs sm:max-w-md mx-auto">
                  <div
                    className={`relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden ${
                      isDark
                        ? "bg-gradient-to-br from-slate-800 to-slate-900"
                        : "bg-gradient-to-br from-slate-100 to-slate-200"
                    } shadow-xl sm:shadow-2xl`}
                  >
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-6 sm:p-8">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6 shadow-lg sm:shadow-xl">
                        AK
                      </div>

                      <div
                        className={`text-center space-y-1 sm:space-y-2 ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <h3 className="text-lg sm:text-xl font-semibold">
                          Full Stack Developer
                        </h3>
                        <p
                          className={`text-xs sm:text-sm ${
                            isDark ? "text-slate-400" : "text-slate-600"
                          }`}
                        ></p>
                        <div className="flex items-center justify-center space-x-2 mt-2 sm:mt-4">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span
                            className={`text-xs ${
                              isDark ? "text-slate-400" : "text-slate-600"
                            }`}
                          >
                            Currently available
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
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
