import React, { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import SkillProgress from '../components/SkillProgress';
import ExperienceTimeline from '../components/ExperienceTimeline';
import TerminalConsole from '../components/TerminalConsole';

const API_BASE_URL = 'http://localhost:5000/api';

export default function PortfolioMain() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter and Modal States
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch projects, skills, experience concurrently
        const [projRes, skillRes, expRes] = await Promise.all([
          fetch(`${API_BASE_URL}/portfolio/projects`),
          fetch(`${API_BASE_URL}/portfolio/skills`),
          fetch(`${API_BASE_URL}/portfolio/experience`)
        ]);

        if (projRes.ok && skillRes.ok && expRes.ok) {
          const projs = await projRes.json();
          const sks = await skillRes.json();
          const exps = await expRes.json();

          setProjects(projs);
          setSkills(sks);
          setExperiences(exps);
        } else {
          throw new Error('API request failed');
        }
      } catch (err) {
        console.warn('API error, loading fallback mockup data:', err);
        loadFallbackData();
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const loadFallbackData = () => {
    // Exact seed equivalents so the app always renders perfectly
    setProjects([
      {
        id: 1,
        title: 'HolidayRetreat',
        description: 'A premium holiday villa booking and rental platform featuring real-time availability filters and reservation flows.',
        longDescription: 'HolidayRetreat is a full-stack booking system designed for luxury vacation rentals. It features a responsive grid view, category filters, and an interactive reservation calendar. Users can query dates, select package add-ons, and submit bookings. Built with React and Express, backed by a persistent relational database schema.',
        tags: 'React,Node.js,Express,SQLite,CSS variables',
        githubUrl: 'https://github.com/example/holiday-retreat',
        liveUrl: 'https://holiday-retreat.example.com',
        image: '/projects/holiday-retreat.jpg',
        category: 'Fullstack'
      },
      {
        id: 2,
        title: 'Gen AI Product Designer',
        description: 'An AI-powered design assistant utilizing text-to-image diffusion models to generate industrial prototypes and renders.',
        longDescription: 'Gen AI Product Designer is a prototype creator built to streamline manufacturing design workflows. Users input detailed product specifications, colors, and aesthetics to generate high-fidelity 3D-like concept images. Features custom canvas components, prompt tuning tools, and historical design libraries.',
        tags: 'React,Node.js,Generative AI,OpenAI API,CSS',
        githubUrl: 'https://github.com/example/genai-product-designer',
        liveUrl: 'https://genai-designer.example.com',
        image: '/projects/genai-designer.jpg',
        category: 'Frontend'
      },
      {
        id: 3,
        title: 'Service Request Management System',
        description: 'A relational database system tracking utility maintenance tickets, engineer dispatch logs, and completion audits.',
        longDescription: 'Developed as a DBMS academic paper project, this system implements a normalized relational database schema (MySQL) to manage utility maintenance tickets. Features complex joins and transactional triggers to handle customer queries, assign jobs to department technicians, and record technician time sheets and materials invoices.',
        tags: 'Node.js,Express,MySQL,SQL,Relational DBMS',
        githubUrl: 'https://github.com/example/service-request-management',
        liveUrl: 'https://service-request-db.example.com',
        image: '/projects/service-request.jpg',
        category: 'Backend'
      }
    ]);

    setSkills([
      { name: 'React.js', category: 'Frontend', level: 90 },
      { name: 'JavaScript (ES6+)', category: 'Frontend', level: 95 },
      { name: 'CSS3 / HTML5', category: 'Frontend', level: 95 },
      { name: 'Node.js', category: 'Backend', level: 88 },
      { name: 'Express.js', category: 'Backend', level: 90 },
      { name: 'PostgreSQL', category: 'Database', level: 85 },
      { name: 'Git & GitHub', category: 'Tools', level: 90 },
    ]);

    setExperiences([
      {
        id: 1,
        role: 'Lead Full-Stack Developer',
        company: 'ByteCraft Solutions',
        location: 'San Francisco, CA (Remote)',
        duration: '2024 - Present',
        description: 'Led a team of 4 developers to build a scalable B2B smart dashboard.\nRefactored legacy codebase, improving client-side performance and page load speeds by 40%.\nIntroduced Docker containerization and customized CI/CD pipelines, reducing deployment cycles by 65%.'
      },
      {
        id: 2,
        role: 'Frontend Developer',
        company: 'PixelForge Studios',
        location: 'New York, NY',
        duration: '2022 - 2024',
        description: 'Developed highly interactive and animated user interfaces for premium e-commerce clients.\nBuilt customizable web animation components utilizing CSS Grid, Custom Variables, and GSAP.\nCollaborated directly with UI/UX designers to implement responsive, pixel-perfect design languages and accessible (WCAG) component libraries.'
      }
    ]);
  };

  const handleContactSubmit = async (formData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contact/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      return res.ok;
    } catch (err) {
      console.error('Submit contact error:', err);
      return false;
    }
  };

  // Group skills by category
  const categories = [...new Set(skills.map(s => s.category))];

  // Filter projects
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ fontFamily: 'monospace', color: 'var(--primary)' }}>INITIALIZING PORTFOLIO...</h2>
      </div>
    );
  }

  return (
    <>
      {/* 1. HERO SECTION */}
      <header id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-subtitle">Available for Hire</span>
            <h1 className="hero-title">
              Crafting Digital <br />
              <span className="gradient-text">Experiences</span>
            </h1>
            <p className="hero-description">
              Hello! I am a passionate Full-Stack Developer specializing in high-fidelity React interfaces, scalable Express backends, and robust system architectures.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          
          <div className="hero-img-container">
            <div className="hero-glow-orb"></div>
            <div className="hero-shapes">
              <div style={{ color: 'var(--text-primary)', fontSize: '5rem', fontWeight: '800' }}>
                &lt;/&gt;
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. ABOUT & TIMELINE SECTION */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">A brief overview of my professional trajectory and career timeline.</p>
          </div>
          
          <div className="about-grid">
            <div className="glass-card about-card">
              <h3 style={{ marginBottom: '20px' }}>Who I Am</h3>
              <div className="about-text">
                <p>
                  I am a software engineer driven by clean code and premium aesthetics. I build responsive, functional web applications that prioritize the end-user experience.
                </p>
                <p>
                  My engineering philosophy focuses on modular component designs, rigorous database normalization, and optimized page speed metrics.
                </p>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Current Role</span>
                  <span className="info-value">Full-Stack Developer</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Degree</span>
                  <span className="info-value">B.S. Computer Science</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 style={{ marginBottom: '28px', paddingLeft: '32px' }}>Professional History</h3>
              <ExperienceTimeline experiences={experiences} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Skills & Tech Stack</h2>
            <p className="section-subtitle">Proficiencies in web technologies, database models, and developer tools.</p>
          </div>
          
          <div className="skills-categories">
            {categories.map((cat) => (
              <div key={cat} className="glass-card skills-category-card">
                <h3 className="skills-category-title">
                  <span>{cat}</span>
                </h3>
                <div className="skills-list">
                  {skills
                    .filter(s => s.category === cat)
                    .map((skill) => (
                      <SkillProgress 
                        key={skill.id || skill.name} 
                        name={skill.name} 
                        level={skill.level} 
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO Showcase */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Explore a collection of interactive full-stack and front-end applications.</p>
          </div>
          
          <div className="projects-filter">
            {['All', 'Fullstack', 'Frontend', 'Backend'].map((category) => (
              <button 
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onOpenModal={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT & TERMINAL */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">Get in touch via standard mail or directly interact with the console terminal.</p>
          </div>
          
          <div className="contact-grid">
            <div className="glass-card contact-info-card">
              <div>
                <h3 style={{ marginBottom: '16px' }}>Let's Connect</h3>
                <p className="contact-desc">
                  Have a job opportunity, contract project, or just want to say hi? Send a message and I'll get back to you within 24 hours.
                </p>
              </div>
              
              <div className="contact-methods">
                <div className="contact-method-item">
                  <div className="contact-icon">✉</div>
                  <div>
                    <div className="contact-method-label">Email Address</div>
                    <div className="contact-method-value">mvdev@example.com</div>
                  </div>
                </div>
                <div className="contact-method-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <div className="contact-method-label">Location</div>
                    <div className="contact-method-value">San Francisco, CA (Open to Remote)</div>
                  </div>
                </div>
              </div>
            </div>
            
            <TerminalConsole 
              projects={projects}
              skills={skills}
              onSubmitContact={handleContactSubmit}
            />
          </div>
        </div>
      </section>

      {/* 6. MODAL OVERLAY */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
