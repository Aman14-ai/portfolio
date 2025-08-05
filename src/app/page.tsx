'use client'
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';

const Portfolio: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // const projects = [
  //   {
  //     id: 1,
  //     title: 'Neural Finance',
  //     category: 'FinTech • AI/ML',
  //     description: 'Revolutionary financial platform leveraging machine learning for predictive analytics and automated trading strategies.',
  //     longDescription: 'Built a comprehensive trading platform with real-time market analysis, AI-powered investment recommendations, and automated portfolio management. Features advanced data visualization, risk assessment algorithms, and seamless integration with multiple financial APIs.',
  //     technologies: ['React', 'Python', 'TensorFlow', 'WebSocket', 'D3.js', 'PostgreSQL'],
  //     image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop',
  //     metrics: { users: '25K+', volume: '$50M+', accuracy: '94.3%' },
  //     status: 'Live',
  //     github: '#',
  //     live: '#',
  //     featured: true,
  //     color: 'from-blue-500 to-purple-600'
  //   },
  //   {
  //     id: 2,
  //     title: 'EcoSphere',
  //     category: 'GreenTech • IoT',
  //     description: 'IoT-powered environmental monitoring system with real-time data analytics and sustainability tracking.',
  //     longDescription: 'Developed a comprehensive environmental monitoring platform that collects data from IoT sensors, provides real-time analytics, and generates actionable insights for sustainability initiatives.',
  //     technologies: ['Next.js', 'IoT', 'Time Series DB', 'WebRTC', 'Chart.js', 'Firebase'],
  //     image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
  //     metrics: { sensors: '1000+', data: '10TB+', impact: '30% CO₂↓' },
  //     status: 'Beta',
  //     github: '#',
  //     live: '#',
  //     featured: true,
  //     color: 'from-green-500 to-teal-600'
  //   },
  //   {
  //     id: 3,
  //     title: 'CodeForge',
  //     category: 'Developer Tools • SaaS',
  //     description: 'Advanced code collaboration platform with AI-powered code review and real-time pair programming.',
  //     longDescription: 'Created a next-generation development platform featuring intelligent code analysis, automated testing, collaborative editing, and AI-assisted debugging tools.',
  //     technologies: ['Electron', 'WebAssembly', 'Monaco Editor', 'WebRTC', 'Redis', 'Docker'],
  //     image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
  //     metrics: { developers: '15K+', repos: '50K+', uptime: '99.98%' },
  //     status: 'Live',
  //     github: '#',
  //     live: '#',
  //     featured: false,
  //     color: 'from-purple-500 to-pink-600'
  //   }
  // ];
  return (
    <main className={`min-h-screen transition-all duration-500 ${isDark ? 'dark bg-slate-950' : 'bg-white'}`}>
      <Navbar activeSection={activeSection}  isDark={isDark} setIsDark={setIsDark} />
      <Hero isDark={isDark} isLoaded={isLoaded}  />
      <About isDark={isDark}/>
      <Skills isDark={isDark} />

      {/* Contact Section */}
      <section id="contact" className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-cyan-500 to-purple-500"></div>
              <span className="text-cyan-500 font-semibold">Contact Me</span>
              <div className="w-12 h-px bg-gradient-to-r from-purple-500 to-cyan-500"></div>
            </div>
            <h2 className={`text-4xl lg:text-6xl font-bold mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Let us
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"> Connect</span>
            </h2>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Portfolio;
      