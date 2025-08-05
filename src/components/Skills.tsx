import { Code2, Database, Globe, Palette, Server, Smartphone } from "lucide-react";
import React from "react";

const Skills = ({ isDark }: { isDark: boolean }) => {
  const skills = [
    {
      name: "Frontend Mastery",
      description: "Creating immersive user experiences",
      technologies: ["React", "Next.js", "TypeScript", "Three.js"],
      icon: <Code2 className="w-6 h-6" />,
      gradient: "from-cyan-400 via-blue-500 to-purple-600",
      level: 95,
    },
    {
      name: "Backend Architecture",
      description: "Scalable server-side solutions",
      technologies: ["Node.js", "Python", "GraphQL", "Microservices"],
      icon: <Server className="w-6 h-6" />,
      gradient: "from-emerald-400 via-teal-500 to-green-600",
      level: 90,
    },
    {
      name: "Database Engineering",
      description: "Optimized data management",
      technologies: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
      icon: <Database className="w-6 h-6" />,
      gradient: "from-purple-400 via-violet-500 to-indigo-600",
      level: 88,
    },
    {
      name: "Design Systems",
      description: "Pixel-perfect implementations",
      technologies: ["Figma", "Tailwind", "Framer Motion", "WebGL"],
      icon: <Palette className="w-6 h-6" />,
      gradient: "from-pink-400 via-rose-500 to-red-600",
      level: 85,
    },
    {
      name: "Mobile Innovation",
      description: "Cross-platform excellence",
      technologies: ["React Native", "Flutter", "PWA", "Capacitor"],
      icon: <Smartphone className="w-6 h-6" />,
      gradient: "from-amber-400 via-orange-500 to-yellow-600",
      level: 82,
    },
    {
      name: "Cloud Infrastructure",
      description: "Distributed system architecture",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      icon: <Globe className="w-6 h-6" />,
      gradient: "from-indigo-400 via-blue-500 to-cyan-600",
      level: 87,
    },
  ];

  return (
    <section
      id="skills"
      className={`py-24 px-6 ${isDark ? "bg-slate-950" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            <span className="text-cyan-500 font-semibold">
              Skills & Expertise
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500 to-cyan-500"></div>
          </div>
          <h2
            className={`text-4xl lg:text-6xl font-bold mb-8 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Technologies I
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              {" "}
              master
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <div key={skill.name} className="group relative">
              <div
                className={`h-full p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 hover:scale-105 ${
                  isDark
                    ? "bg-slate-900/50 border-slate-700/50 hover:bg-slate-800/50"
                    : "bg-slate-50/50 border-slate-200/50 hover:bg-white/50"
                } shadow-lg hover:shadow-2xl`}
              >
                {/* Skill Icon with Gradient */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {skill.icon}
                </div>

                <h3
                  className={`text-xl font-bold mb-3 ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {skill.name}
                </h3>

                <p
                  className={`text-sm mb-6 ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {skill.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div
                    className={`w-full h-2 rounded-full ${
                      isDark ? "bg-slate-700" : "bg-slate-200"
                    } overflow-hidden`}
                  >
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.gradient} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div
                    className={`text-xs mt-2 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {skill.level}% Proficiency
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-300 ${
                        isDark
                          ? "bg-slate-800 text-slate-300 group-hover:bg-slate-700"
                          : "bg-slate-100 text-slate-700 group-hover:bg-slate-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
