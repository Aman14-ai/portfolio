import React from "react";

const About = ({isDark}: {isDark: boolean}) => {
  return (
    <section
      id="about"
      className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 ${isDark ? "bg-slate-900/50" : "bg-slate-50"}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                <span className="text-cyan-500 font-semibold text-sm sm:text-base">About Me</span>
              </div>
              <h2
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Passionate about creating
                <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  digital solutions
                </span>
              </h2>
            </div>

            <div
              className={`space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <p>
                With over 4 years of experience in full-stack development, I
                specialize in creating scalable web applications that solve
                real-world problems.
              </p>
              <p>
                I believe in clean code, intuitive design, and strategic thinking. 
                Whether architecting backend systems or crafting UIs, I focus on 
                performance and attention to detail.
              </p>
            </div>

            {/* Achievement Stats - Stack on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8">
              {[
                { number: "50+", label: "Projects" },
                { number: "4+", label: "Years Exp" },
                { number: "25+", label: "Clients" },
              ].map((stat, index) => (
                <div key={index} className="text-center p-3 sm:p-0">
                  <div
                    className={`text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent`}
                  >
                    {stat.number}
                  </div>
                  <div
                    className={`text-xs sm:text-sm ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Timeline - Full width on mobile */}
          <div
            className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl w-full ${
              isDark ? "bg-slate-800/50" : "bg-white"
            } shadow-lg sm:shadow-xl border ${
              isDark ? "border-slate-700/50" : "border-slate-200"
            }`}
          >
            <h3
              className={`text-xl sm:text-2xl font-bold mb-6 sm:mb-8 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              My Journey
            </h3>

            <div className="space-y-6 sm:space-y-8">
              {[
                {
                  year: "2024",
                  title: "Senior Full Stack Dev",
                  company: "TechCorp Solutions",
                  status: "current",
                },
                {
                  year: "2022",
                  title: "Full Stack Developer",
                  company: "Digital Innovations",
                  status: "past",
                },
                {
                  year: "2021",
                  title: "Frontend Developer",
                  company: "StartupXYZ",
                  status: "past",
                },
                {
                  year: "2020",
                  title: "Junior Developer",
                  company: "CodeCraft",
                  status: "past",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 sm:space-x-4">
                  <div
                    className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full mt-1 flex-shrink-0 ${
                      item.status === "current"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-500 shadow-md sm:shadow-lg shadow-cyan-500/50"
                        : isDark
                        ? "bg-slate-600"
                        : "bg-slate-300"
                    }`}
                  ></div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <span
                        className={`text-xs sm:text-sm font-medium ${
                          item.status === "current"
                            ? "text-cyan-500"
                            : isDark
                            ? "text-slate-400"
                            : "text-slate-500"
                        }`}
                      >
                        {item.year}
                      </span>
                      {item.status === "current" && (
                        <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <h4
                      className={`font-semibold text-sm sm:text-base ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;