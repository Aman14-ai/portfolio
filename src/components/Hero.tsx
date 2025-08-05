import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import React from "react";

const Hero = ({isDark,isLoaded}:{isDark:boolean,isLoaded:boolean}) => {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
              : "bg-gradient-to-br from-slate-50 via-white to-slate-100"
          }`}
        ></div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"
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
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Status Badge */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span
                  className={`text-sm font-medium ${
                    isDark ? "text-green-400" : "text-green-600"
                  }`}
                >
                  Available for new projects
                </span>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-6">
                  <h1 className="text-6xl lg:text-8xl font-black leading-none">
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

                  <div className="space-y-4">
                    <p
                      className={`text-2xl lg:text-3xl font-light ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Senior Full Stack Developer
                    </p>
                    <p
                      className={`text-lg lg:text-xl leading-relaxed max-w-2xl ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      Crafting exceptional digital experiences through
                      innovative code, cutting-edge design, and strategic
                      thinking. Specialized in scalable web applications and
                      modern development practices.
                    </p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                    <span>Let us Collaborate</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    className={`px-8 py-4 rounded-full font-semibold border-2 transition-all duration-300 flex items-center space-x-2 hover:scale-105 ${
                      isDark
                        ? "border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-900"
                        : "border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Resume</span>
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex items-center space-x-6 pt-8">
                  {[
                    {
                      icon: <Github className="w-6 h-6" />,
                      href: "#",
                      label: "GitHub",
                    },
                    {
                      icon: <Linkedin className="w-6 h-6" />,
                      href: "#",
                      label: "LinkedIn",
                    },
                    {
                      icon: <Mail className="w-6 h-6" />,
                      href: "#",
                      label: "Email",
                    },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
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

              {/* Unique Profile Section */}
              <div className="lg:col-span-5 relative">
                <div className="relative w-full max-w-md mx-auto">
                  {/* Main Profile Card */}
                  <div
                    className={`relative aspect-[3/4] rounded-3xl overflow-hidden ${
                      isDark
                        ? "bg-gradient-to-br from-slate-800 to-slate-900"
                        : "bg-gradient-to-br from-slate-100 to-slate-200"
                    } shadow-2xl`}
                  >
                    {/* Profile Content */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-8">
                      <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold text-white mb-6 shadow-xl">
                        AK
                      </div>

                      <div
                        className={`text-center space-y-2 ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <h3 className="text-xl font-semibold">
                          Senior Developer
                        </h3>
                        <p
                          className={`text-sm ${
                            isDark ? "text-slate-400" : "text-slate-600"
                          }`}
                        >
                          4+ Years Experience
                        </p>
                        <div className="flex items-center justify-center space-x-2 mt-4">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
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

                    {/* Floating Stats */}
                    <div className="absolute -top-4 -left-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      50+ Projects
                    </div>

                    <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      25+ Clients
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div
                    className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-80 animate-bounce"
                    style={{ animationDuration: "3s" }}
                  ></div>
                  <div
                    className="absolute -bottom-8 -left-8 w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full opacity-80 animate-bounce"
                    style={{ animationDuration: "2s", animationDelay: "1s" }}
                  ></div>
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
