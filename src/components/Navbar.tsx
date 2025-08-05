import { Menu, Moon, Sun } from "lucide-react";
import React from "react";

const Navbar = ({ activeSection, isDark, setIsDark }:{activeSection: string, isDark: boolean, setIsDark: React.Dispatch<React.SetStateAction<boolean>>}) => {
  const toggleTheme = () => setIsDark(!isDark);
  const navigation = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 `}
    >
      <div
        className={`px-8 py-4 rounded-full backdrop-blur-xl border transition-all duration-300 ${
          isDark
            ? "bg-slate-900/80 border-slate-700/50 text-white"
            : "bg-white/80 border-slate-200/50 text-slate-900"
        }`}
      >
        <div className="flex items-center space-x-8">
          <div className="text-xl font-bold">
            <span>AK</span>
            <span className="text-cyan-500">.</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  activeSection === item.href.slice(1)
                    ? "text-cyan-500"
                    : isDark
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDark
                  ? "bg-slate-800 hover:bg-slate-700"
                  : "bg-slate-100 hover:bg-slate-200"
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button className="md:hidden">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
