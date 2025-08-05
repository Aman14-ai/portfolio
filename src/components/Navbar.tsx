import { Menu, Moon, Sun, X } from "lucide-react";
import React, { useState } from "react";

const Navbar = ({ activeSection, isDark, setIsDark }:{activeSection: string, isDark: boolean, setIsDark: React.Dispatch<React.SetStateAction<boolean>>}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const navigation = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 w-full max-w-[90vw] sm:max-w-md`}
      >
        <div
          className={`px-6 py-3 sm:px-8 sm:py-4 rounded-full backdrop-blur-xl border transition-all duration-300 ${
            isDark
              ? "bg-slate-900/80 border-slate-700/50 text-white"
              : "bg-white/80 border-slate-200/50 text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between space-x-8">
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
                aria-label="Toggle dark mode"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button 
                className="md:hidden p-2"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div 
          className={`fixed top-0 left-0 w-full h-screen z-40 pt-24 pb-12 px-6 backdrop-blur-lg transition-all duration-300 flex flex-col ${
            isDark ? "bg-slate-900/95" : "bg-white/95"
          }`}
        >
          <div className="flex flex-col space-y-6 items-center">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={toggleMobileMenu}
                className={`text-lg font-medium py-2 transition-colors duration-300 ${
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
        </div>
      )}
    </>
  );
};

export default Navbar;