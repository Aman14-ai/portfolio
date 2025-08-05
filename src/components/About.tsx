import React from "react";

const About = ({isDark}: {isDark: boolean}) => {
  return (
    <section
      id="about"
      className={`py-24 px-6 ${isDark ? "bg-slate-900/50" : "bg-slate-50"}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                <span className="text-cyan-500 font-semibold">About Me</span>
              </div>
              <h2
                className={`text-4xl lg:text-6xl font-bold mb-8 ${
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
              className={`space-y-6 text-lg leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <p>
                With over 4 years of experience in full-stack development, I
                specialize in creating scalable web applications that solve
                real-world problems. My journey began with a curiosity about how
                things work and evolved into a passion for building exceptional
                digital experiences.
              </p>
              <p>
                I believe in the power of clean code, intuitive design, and
                strategic thinking. Whether it is architecting complex backend
                systems or crafting pixel-perfect user interfaces, I approach
                every project with meticulous attention to detail and a focus on
                performance optimization.
              </p>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              {[
                { number: "50+", label: "Projects Delivered" },
                { number: "4+", label: "Years Experience" },
                { number: "25+", label: "Happy Clients" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent`}
                  >
                    {stat.number}
                  </div>
                  <div
                    className={`text-sm ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Timeline */}
          <div
            className={`p-8 rounded-3xl ${
              isDark ? "bg-slate-800/50" : "bg-white"
            } shadow-xl border ${
              isDark ? "border-slate-700/50" : "border-slate-200"
            }`}
          >
            <h3
              className={`text-2xl font-bold mb-8 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Journey Timeline
            </h3>

            <div className="space-y-8">
              {[
                {
                  year: "2024",
                  title: "Senior Full Stack Developer",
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
                <div key={index} className="flex items-start space-x-4">
                  <div
                    className={`w-4 h-4 rounded-full mt-1 flex-shrink-0 ${
                      item.status === "current"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/50"
                        : isDark
                        ? "bg-slate-600"
                        : "bg-slate-300"
                    }`}
                  ></div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <span
                        className={`text-sm font-medium ${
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
                        <span className="px-2 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <h4
                      className={`font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-sm ${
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
