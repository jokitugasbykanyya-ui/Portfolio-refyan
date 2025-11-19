import { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Mail, Phone, MapPin, Linkedin, Github, Download, Menu, X, Briefcase, Code, Wrench, GraduationCap, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const profileImage = "/profile.png";
  const cvFile = "/resume.pdf";

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    setActiveSection(id);
  };

  const experiences = [
    {
      title: "Assistant Engineer",
      company: "PT Wifgasindo Dinamika Instrument Engineering",
      location: "Balikpapan, Indonesia",
      period: "May 2025 - Present",
      type: "Full-time",
      description: [
        "Monitoring and verifying the progress of electrical work in the field according to project planning and specifications.",
        "Calculate the BOQ, including the number of lights per tag, the length of the grounding cable, and the total length of the cable tray for all buildings.",
        "Ensure all tagging is installed according to the layout, numbering, and provisions in the drawing.",
        "Coordinate with supervisors, engineering, and QA/QC to ensure timely completion of work."
      ]
    },
    {
      title: "Mobile & Web Developer",
      company: "Coding.in",
      location: "Remote",
      period: "Jan 2025 - Apr 2025",
      type: "Remote",
      description: [
        "Developed web applications using Laravel framework and PHP",
        "Built cross-platform mobile apps using Flutter and Dart",
        "Conducted debugging, testing, and optimization",
        "Designed responsive and user-friendly UI/UX"
      ]
    },
    {
      title: "Administrative Assistant",
      company: "DPPPAKB Kabupaten Jember",
      location: "Jember, Indonesia",
      period: "Oct 2023 - Feb 2024",
      type: "Internship",
      description: [
        "Managed administrative documents and archiving",
        "Data entry and record-keeping",
        "Maintained agency's website",
        "Provided administrative support to team"
      ]
    }
  ];

  const projects = [
    {
      title: "E-Learning Giat Cerika",
      tech: "Flutter, Dart",
      year: "2024",
      description: "Mobile learning application with interactive features",
      category: "Mobile"
    },
    {
      title: "Admin Panel System",
      tech: "Laravel, React",
      year: "2024-2025",
      description: "Full-stack admin dashboard with modern architecture",
      category: "Web"
    },
    {
      title: "RDMP RU V Balikpapan",
      tech: "Electrical Systems, Monitoring Plan, Data management",
      year: "2025",
      description: "Electrical and instrumentation project for industrial facility with comprehensive monitoring and technical review",
      category: "Industrial"
    }
  ];

  const skills = {
    programming: ["JavaScript", "PHP", "Dart", "Python", "SQL"],
    frameworks: ["Laravel", "React", "Flutter", "Express.js"],
    tools: ["Git", "GitHub", "Vercel", "VS Code", "Postman"],
    engineering: ["Electrical Systems", "Technical Review Drawing", "Monitoring plan"]
  };

  const certifications = [
    "Junior Mobile Programmer Certification (2024)",
    "Microsoft Office Competency Test (2024)",
    "English Proficiency Test (2024)"
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950 text-gray-900 dark:text-white transition-all duration-500 relative overflow-hidden">
        
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-pink-500/10 dark:bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 w-full backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 z-50 border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="text-2xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                RGZ
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-1">
                {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-6 py-2 capitalize rounded-full font-medium transition-all duration-300 ${
                      activeSection === item 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/50' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-gray-200/50 dark:border-gray-700/50 backdrop-blur-xl bg-white/90 dark:bg-gray-900/90">
              <div className="px-4 py-6 space-y-2">
                {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-6 py-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white capitalize transition-all duration-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 space-y-8 animate-fade-in">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-full border border-blue-500/20 backdrop-blur-sm">
                  <Sparkles className="text-blue-600 dark:text-blue-400" size={16} />
                  <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Available for opportunities
                  </span>
                </div>
                
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                  Hi, I'm{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                    Refyan Gigas Zidane
                  </span>
                </h1>
                
                <p className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-300 dark:to-white">
                  Engineer Assistant | Web Developer Enthusiast 
                </p>
                
                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                  Blending industrial field experience with tech-savvy analytical skills to create practical, data-driven solutions.
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 flex items-center gap-2"
                  >
                    Let's Connect
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                  <a
                    href={cvFile}
                    className="px-8 py-4 border-2 border-gray-300 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 rounded-2xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl inline-flex items-center gap-2"
                  >
                    <Download size={20} />
                    Download CV
                  </a>
                </div>
              </div>
              
              <div className="flex-shrink-0 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
                <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-2 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-full"></div>
                  <img 
                    src={profileImage} 
                    alt="Refyan Gigas Zidane" 
                    className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl sm:text-6xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6 backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  I'm a dedicated Diploma graduate in Information Management from Politeknik Negeri Jember with a passion for technology and engineering. My journey has taken me from web and mobile development to industrial field engineering, giving me a unique perspective on how software solutions can optimize real-world operations.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Currently serving as an Assistant Engineer at PT Wifgasindo Dinamika in Balikpapan, I support electrical works on industrial-scale projects while maintaining my software development skills. I'm passionate about creating efficient, scalable solutions whether in code or in the field.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] flex items-start gap-6">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Education</h3>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">Diploma in Information Management</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Politeknik Negeri Jember (GPA: 3.60/4.00 - Cumlaude)</p>
                  </div>
                </div>

                <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] flex items-start gap-6">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Location</h3>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">Currently in Balikpapan, East Kalimantan</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Originally from Probolinggo, East Java</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl sm:text-6xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Work Experience
            </h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.02] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {exp.title}
                      </h3>
                      <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{exp.company}</p>
                      <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <MapPin size={16} />
                        {exp.location}
                      </p>
                    </div>
                    <div className="text-left sm:text-right space-y-2">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-bold shadow-lg">
                        {exp.type}
                      </span>
                      <p className="text-gray-600 dark:text-gray-400 font-medium">{exp.period}</p>
                    </div>
                  </div>
                  
                  <ul className="relative space-y-3">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                        <span className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2"></span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl sm:text-6xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Code className="text-white" size={28} />
                  </div>
                  <h3 className="font-black text-xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Programming</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.programming.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-bold hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="text-white" size={28} />
                  </div>
                  <h3 className="font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Frameworks</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.frameworks.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-bold hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500 hover:scale-[1.05]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Wrench className="text-white" size={28} />
                  </div>
                  <h3 className="font-black text-xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-700 dark:text-green-300 rounded-full text-sm font-bold hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 hover:scale-[1.05]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Award className="text-white" size={28} />
                  </div>
                  <h3 className="font-black text-xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Engineering</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.engineering.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-bold hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-500">
              <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl shadow-lg">
                  <Award className="text-white" size={28} />
                </div>
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Certifications</span>
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 hover:scale-105 transition-transform">
                    <span className="flex-shrink-0 text-blue-600 dark:text-blue-400 mt-1">✓</span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl sm:text-6xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-rotate-1 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-bold shadow-lg">
                        {project.category}
                      </span>
                      <span className="text-sm font-bold text-gray-500 dark:text-gray-400">{project.year}</span>
                    </div>
                    
                    <h3 className="text-2xl font-black mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                      {project.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.split(', ').map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-full text-xs font-bold border border-gray-300 dark:border-gray-600">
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

        {/* Contact Section */}
        <section id="contact" className="py-24 px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-5xl sm:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-2xl text-gray-700 dark:text-gray-300 mb-16 font-medium">
              I'm always open to discussing new projects, opportunities, or partnerships.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <a
                href="mailto:refyanzidane@gmail.com"
                className="group flex flex-col items-center gap-4 p-8 backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:scale-110 hover:-rotate-3 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                  <Mail className="text-white" size={32} />
                </div>
                <span className="relative font-black text-lg">Email</span>
                <span className="relative text-sm text-gray-600 dark:text-gray-400 font-medium">refyanzidane@gmail.com</span>
              </a>

              <a
                href="tel:+6281953101442"
                className="group flex flex-col items-center gap-4 p-8 backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500 hover:scale-110 hover:rotate-3 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                  <Phone className="text-white" size={32} />
                </div>
                <span className="relative font-black text-lg">Phone</span>
                <span className="relative text-sm text-gray-600 dark:text-gray-400 font-medium">+62 819-5310-1442</span>
              </a>

              <a
                href="https://www.linkedin.com/in/refyan-gigas-9625b9255/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4 p-8 backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-blue-700/30 transition-all duration-500 hover:scale-110 hover:-rotate-3 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-4 bg-gradient-to-br from-blue-700 to-blue-500 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                  <Linkedin className="text-white" size={32} />
                </div>
                <span className="relative font-black text-lg">LinkedIn</span>
                <span className="relative text-sm text-gray-600 dark:text-gray-400 font-medium">Connect with me</span>
              </a>

              <a
                href="https://github.com/refyangigas"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4 p-8 backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl hover:shadow-gray-500/30 transition-all duration-500 hover:scale-110 hover:rotate-3 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700/10 to-gray-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-4 bg-gradient-to-br from-gray-800 to-gray-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                  <Github className="text-white" size={32} />
                </div>
                <span className="relative font-black text-lg">GitHub</span>
                <span className="relative text-sm text-gray-600 dark:text-gray-400 font-medium">View my code</span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-gray-200/50 dark:border-gray-700/50 backdrop-blur-xl bg-white/30 dark:bg-gray-900/30">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">
              © 2025 Refyan Gigas Zidane. Built with React & Tailwind CSS.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              Crafted with passion and innovation ✨
            </p>
          </div>
        </footer>
      </div>
      
      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}