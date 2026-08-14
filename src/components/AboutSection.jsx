import React from "react";
import TextReveal from "./TextReveal";

const techStack = [
  {
    category: "Backend & Core",
    items: [
      { name: "Java", level: "Core & Enterprise", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" },
      { name: "Spring Boot", level: "REST APIs & Security", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg" },
      { name: "Microservices", level: "Architecture & Eureka", icon: "https://cdn-icons-png.flaticon.com/512/2165/2165683.png" },
      { name: "Hibernate / JPA", level: "ORM & Data Access", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/hibernate/hibernate-original.svg" },
    ],
  },
  {
    category: "Frontend & Animation",
    items: [
      { name: "React.js", level: "SPA & Hooks", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
      { name: "JavaScript", level: "ES6+ & Async", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
      { name: "Tailwind CSS", level: "Responsive UI", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "GSAP & Lenis", level: "Smooth Scroll & Motion", icon: "https://cdn.worldvectorlogo.com/logos/gsap-greensock.svg" },
    ],
  },
  {
    category: "Database & Cloud / DevOps",
    items: [
      { name: "PostgreSQL", level: "Relational DB", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", level: "Database Management", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" },
      { name: "Docker", level: "Containerization", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg" },
      { name: "Git & GitHub", level: "Version Control", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" },
    ],
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen py-24 px-6 md:px-16 bg-[#fafafa] flex flex-col justify-center border-t border-gray-200">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-16">
          <TextReveal splitBy="words">
            <span className="text-xs uppercase tracking-widest font-mono text-gray-500 block mb-2">
              03. ABOUT THE DEVELOPER
            </span>
          </TextReveal>
          <TextReveal splitBy="chars">
            <h2 className="text-4xl md:text-5xl font-black font-heading text-black tracking-tight">
              JAVA FULL STACK ENGINEER
            </h2>
          </TextReveal>
        </div>

        {/* 2-Column Grid: Image Left, Description & Tech Stack Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Developer Image & Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-gray-200 group">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80"
                alt="Amit Sahoo - Java Full Stack Developer"
                className="w-full h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                  <h3 className="text-xl font-bold font-mono text-white">Amit Sahoo</h3>
                  <p className="text-sm text-gray-300">Java Full Stack Specialist</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-emerald-300 font-mono">Available for New Projects</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md mt-6">
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="block text-2xl font-black font-mono text-black">3+</span>
                <span className="text-xs text-gray-500 font-sans">Years Exp</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="block text-2xl font-black font-mono text-black">40+</span>
                <span className="text-xs text-gray-500 font-sans">APIs & Apps</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="block text-2xl font-black font-mono text-black">100%</span>
                <span className="text-xs text-gray-500 font-sans">Clean Code</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Description & Tech Stack Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Bio & Intro */}
            <div className="space-y-4 mb-10">
              <h3 className="text-2xl font-bold text-black font-heading leading-snug">
                Architecting robust backend services & fluid, interactive web experiences.
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                I am a passionate <strong className="text-black font-semibold">Java Full Stack Developer</strong> with deep expertise in designing high-concurrency microservices, Spring Boot backend systems, RESTful APIs, and relational databases. On the frontend, I craft pixel-perfect, highly animated single-page applications using React, Tailwind CSS, and GSAP.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Whether implementing enterprise security with Spring Security & JWT, optimizing SQL queries in PostgreSQL/MySQL, or crafting smooth motion-driven user interfaces with Lenis, I focus on clean architecture, performance, and scalability.
              </p>
            </div>

            {/* Tech Stack Categories */}
            <div className="space-y-8">
              <h4 className="text-lg font-bold font-mono text-black tracking-wider uppercase border-b border-gray-200 pb-2">
                Primary Technology Stack
              </h4>

              {techStack.map((group, idx) => (
                <div key={idx} className="space-y-3">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">
                    {group.category}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {group.items.map((tech, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-400 transition-all group cursor-default"
                      >
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="w-7 h-7 object-contain group-hover:scale-110 transition-transform"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://cdn-icons-png.flaticon.com/512/1006/1006771.png";
                          }}
                        />
                        <div className="overflow-hidden">
                          <h5 className="text-xs font-bold text-black font-mono truncate">{tech.name}</h5>
                          <span className="text-[10px] text-gray-400 truncate block">{tech.level}</span>
                        </div>
                      </div>
                    ))}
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

export default AboutSection;
