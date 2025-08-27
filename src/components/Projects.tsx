import React from "react";

const Projects = ({ isDark }: { isDark: boolean }) => {
  const projects = [
    {
      id: 1,
      title: "Drive Clone",
      category: "Storage • FS",
      description:
        "A Google Drive clone app that lets users securely upload, store, organize, and share files in the cloud.It features real-time access, easy file management, and seamless collaboration just like Google Drive.",
      longDescription:
        "A Google Drive Clone App that allows users to securely upload, store, and manage their files in the cloud with ease.It supports features like folder organization, file preview, and seamless sharing with others.Users can access their documents anytime, anywhere, ensuring real-time availability and reliability.The app also provides collaborative tools, enabling multiple users to work on shared files efficiently.With a clean and intuitive interface, it delivers a smooth user experience similar to Google Drive.Built with scalability and performance in mind, it ensures safe, fast, and hassle-free file management.",
      technologies: [
        "React",
        "Python",
        "TensorFlow",
        "WebSocket",
        "D3.js",
        "PostgreSQL",
      ],
      image:
        "/google-drive.png",
      metrics: { users: "", volume: "", accuracy: "94.3%" },
      status: "Live",
      github: "https://github.com/Aman14-ai/google-drive-clone",
      live: "https://google-drive-clone-nine-dun.vercel.app/",
      featured: true,
      color: "from-blue-500 to-purple-600",
    },
    {
      id: 2,
      title: "EcoSphere",
      category: "GreenTech • IoT",
      description:
        "IoT-powered environmental monitoring system with real-time data analytics and sustainability tracking.",
      longDescription:
        "Developed a comprehensive environmental monitoring platform that collects data from IoT sensors, provides real-time analytics, and generates actionable insights for sustainability initiatives.",
      technologies: [
        "Next.js",
        "IoT",
        "Time Series DB",
        "WebRTC",
        "Chart.js",
        "Firebase",
      ],
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
      metrics: { sensors: "1000+", data: "10TB+", impact: "30% CO₂↓" },
      status: "Beta",
      github: "#",
      live: "#",
      featured: true,
      color: "from-green-500 to-teal-600",
    },
    {
      id: 3,
      title: "CodeForge",
      category: "Developer Tools • SaaS",
      description:
        "Advanced code collaboration platform with AI-powered code review and real-time pair programming.",
      longDescription:
        "Created a next-generation development platform featuring intelligent code analysis, automated testing, collaborative editing, and AI-assisted debugging tools.",
      technologies: [
        "Electron",
        "WebAssembly",
        "Monaco Editor",
        "WebRTC",
        "Redis",
        "Docker",
      ],
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
      metrics: { developers: "15K+", repos: "50K+", uptime: "99.98%" },
      status: "Live",
      github: "#",
      live: "#",
      featured: false,
      color: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <section
      id="projects"
      className={`py-16 px-4 sm:px-6 md:py-24 ${
        isDark ? "bg-slate-950" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4 sm:mb-6">
            <div className="w-10 sm:w-12 h-px bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            <span className="text-cyan-500 font-semibold text-sm sm:text-base">
              My Work
            </span>
            <div className="w-10 sm:w-12 h-px bg-gradient-to-r from-purple-500 to-cyan-500"></div>
          </div>
          <h2
            className={`text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Featured
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Projects
            </span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-base sm:text-lg ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Here are some of my most impactful projects. Each represents unique
            challenges and innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                isDark ? "bg-slate-900" : "bg-white"
              }`}
            >
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-80`}
                ></div>
                <div className="absolute bottom-0 left-0 p-4 sm:p-6">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      isDark
                        ? "bg-slate-800 text-gray-300"
                        : "bg-white text-gray-800"
                    }`}
                  >
                    {project.category}
                  </span>
                  <h3
                    className={`mt-2 text-xl sm:text-2xl font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <p
                  className={`mb-4 text-sm sm:text-base ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {project.description}
                </p>

                <div className="mb-4 sm:mb-6">
                  <h4
                    className={`text-sm font-semibold mb-2 ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    KEY METRICS:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div
                        key={key}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isDark
                            ? "bg-slate-800 text-cyan-400"
                            : "bg-cyan-100 text-cyan-800"
                        }`}
                      >
                        {value} {key}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4 sm:mb-6">
                  <h4
                    className={`text-sm font-semibold mb-2 ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    TECHNOLOGIES:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <div
                        key={tech}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isDark
                            ? "bg-slate-800 text-purple-400"
                            : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:space-x-3 gap-2 sm:gap-0">
                  <a
                    href={project.github}
                    className={`flex-1 text-center py-2 px-4 rounded-lg font-medium transition ${
                      isDark
                        ? "bg-slate-800 text-white hover:bg-slate-700"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    className={`flex-1 text-center py-2 px-4 rounded-lg font-medium bg-gradient-to-r ${project.color} text-white hover:opacity-90 transition`}
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <button
            className={`inline-flex items-center px-6 py-3 border rounded-full text-sm font-medium transition ${
              isDark
                ? "border-slate-700 text-cyan-400 hover:bg-slate-800"
                : "border-gray-300 text-purple-600 hover:bg-gray-50"
            }`}
          >
            View All Projects
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
