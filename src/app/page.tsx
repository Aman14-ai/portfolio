"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Portfolio: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <main
      className={`min-h-screen transition-all duration-500 ${
        isDark ? "dark bg-slate-950" : "bg-white"
      }`}
    >
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        setIsDark={setIsDark}
      />
      <Hero isDark={isDark} isLoaded={isLoaded} />
      <About isDark={isDark} />
      <Skills isDark={isDark} />
      <Projects isDark={isDark} />

      {/* Contact Section */}
      <Contact isDark={isDark} />
      <Footer isDark={isDark}/>
    </main>
  );
};

export default Portfolio;
