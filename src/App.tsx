import { useState, useEffect } from 'react'
import profileImg from './assets/Homer Batawang.jpg'

// All Banana Guard Screenshots (8 files)
import bg1 from './assets/Banana Guard/Screenshot_20260711-001139.jpg'
import bg2 from './assets/Banana Guard/Screenshot_20260711-001143.jpg'
import bg3 from './assets/Banana Guard/Screenshot_20260711-001153.jpg'
import bg4 from './assets/Banana Guard/Screenshot_20260711-001206.jpg'
import bg5 from './assets/Banana Guard/Screenshot_20260711-001206(1).jpg'
import bg6 from './assets/Banana Guard/Screenshot_20260711-001209.jpg'
import bg7 from './assets/Banana Guard/Screenshot_20260711-001213.jpg'
import bg8 from './assets/Banana Guard/Screenshot_20260711-001226.jpg'

// All CleanSwift Screenshots (8 files)
import cs1 from './assets/Cleanswift/1783699538836.jpg'
import cs2 from './assets/Cleanswift/1783699542751.jpg'
import cs3 from './assets/Cleanswift/1783699563488.jpg'
import cs4 from './assets/Cleanswift/1783699565706.jpg'
import cs5 from './assets/Cleanswift/1783699570637.jpg'
import cs6 from './assets/Cleanswift/1783699574105.jpg'
import cs7 from './assets/Cleanswift/1783699597500.jpg'
import cs8 from './assets/Cleanswift/1783699601149.jpg'

import './App.css'

// SVG Icons
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
  </svg>
)

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
)

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ width: '18px', height: '18px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
)

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '18px', height: '18px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{ width: '20px', height: '20px' }}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{ width: '20px', height: '20px' }}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
)

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
)

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)

const DatabaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
  </svg>
)

const CloudIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
  </svg>
)

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '18px', height: '18px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '18px', height: '18px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '14px', height: '14px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)


interface Project {
  id: string;
  title: string;
  brief: string;
  desc: string;
  tags: string[];
  features: string[];
  images: string[];
  github: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'banana-guard',
    title: 'BananaGuard: Smart AI-Powered Leaf Disease Detector',
    brief: 'An innovative mobile application using computer vision edge AI models to identify and diagnose banana leaf diseases instantly.',
    desc: 'BananaGuard is a mobile agricultural platform designed to help local farmers protect their harvests. Using a custom Convolutional Neural Network (CNN) deployed locally on the device (edge AI), the app analyzes leaf photos, detects symptoms of crop-threatening infections (such as Black Sigatoka, Yellow Sigatoka, and Panama Disease), and provides localized treatment recommendations and prevention tips.',
    tags: ['React Native', 'TensorFlow Lite', 'Python', 'Firebase', 'Mobile AI'],
    features: [
      'Real-time Camera Scan: On-device classification of banana leaf conditions in seconds.',
      'Offline-First Inference: Machine learning models run locally with no active network required.',
      'Disease Library: Interactive database detailing symptoms, causes, and treatments for 12 diseases.',
      'Actionable Treatment Plans: Step-by-step guidance to prevent and control plant disease spreads.',
      'Daily Proactive agricultural tips and environmental warnings.'
    ],
    // Applying all 8 images
    images: [bg3, bg1, bg2, bg4, bg5, bg6, bg7, bg8],
    github: 'https://github.com'
  },
  {
    id: 'cleanswift',
    title: 'CleanSwift: On-Demand Cleaning Service Platform',
    brief: 'A full-stack booking application and administrative dashboard connecting homeowners with professional cleaners.',
    desc: 'CleanSwift is a comprehensive system built to facilitate home service reservations. It provides customers with a web interface to browse service packages (Basic, Deep, or Office cleaning), manage monthly cleaning subscriptions, and secure bookings. It also includes a detailed, real-time Admin Management Dashboard to track user signups, active cleaners, verify service providers, and analyze service category distributions.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Admin Dashboard'],
    features: [
      'On-Demand Booking & Scheduler: Instant cleaner availability checks and reservation grids.',
      'Subscription Plans: Multi-tier recurring packages (Free, Premium, Pro) for regular maintenance.',
      'Admin Dashboard: Tracks metrics like active bookings, total users, cleaners, and monthly revenue.',
      'Real-time Recent Activity log documenting platform events (bookings, payments, verifications).',
      'Service Distribution Analytics showing demand proportions (Basic, Deep, Office cleaning).'
    ],
    // Applying all 8 images
    images: [cs7, cs3, cs4, cs5, cs1, cs2, cs6, cs8],
    github: 'https://github.com'
  }
]

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })
  
  const [skillsLoaded, setSkillsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [formStatus, setFormStatus] = useState<string | null>(null)
  
  // Modal State
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSkillsLoaded(true)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('Please fill out all required fields.')
      return
    }
    
    setFormStatus('Sending message...')
    setTimeout(() => {
      setFormStatus('Message sent successfully! Thank you for reaching out.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }

  const handleDownloadCV = () => {
    window.print()
  }

  const handleOpenProject = (project: Project) => {
    setActiveProject(project)
    setCurrentImageIndex(0)
    document.body.style.overflow = 'hidden'
  }

  const handleCloseProject = () => {
    setActiveProject(null)
    document.body.style.overflow = 'unset'
  }

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!activeProject) return
    setCurrentImageIndex(prev => 
      prev === 0 ? activeProject.images.length - 1 : prev - 1
    )
  }

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!activeProject) return
    setCurrentImageIndex(prev => 
      prev === activeProject.images.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <>
      {/* Sticky Header */}
      <header>
        <div className="container nav-container">
          <div className="logo-text">HB.Dev</div>
          <nav>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#timeline">Timeline</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="nav-actions">
            <button 
              className="theme-toggle" 
              onClick={toggleTheme} 
              aria-label="Toggle dark/light theme"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }} onClick={handleDownloadCV}>
              <DownloadIcon /> CV
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg-glows">
          <div className="glow-1"></div>
          <div className="glow-2"></div>
        </div>
        <div className="container hero-grid">
          <div className="hero-text-content">
            <span className="hero-badge">Welcome to my Space</span>
            <h1 className="hero-title">
              EXECUTIVE SOFTWARE<br />
              <span>DEVELOPER PORTFOLIO</span>
            </h1>
            <h2 className="hero-subtitle">
              Homer Batawang | BSIT 4D Student | Davao del Norte State College
            </h2>
            <p className="hero-desc">
              Dedicated BSIT student at Davao del Norte State College (DNSC) with a passion for software development, 
              systems engineering, and cybersecurity. Seeking to leverage technical expertise in internships 
              and industry projects. Proven track record of academic dedication and hands-on laboratory experiences.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">Contact Me</a>
              <button onClick={handleDownloadCV} className="btn btn-outline">
                <DownloadIcon /> Download CV
              </button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-inner">
                <img src={profileImg} alt="Homer Batawang" className="hero-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Projects & Milestones Section */}
      <section id="timeline">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Academic Roadmap</span>
            <h2 className="section-title">Academic Projects Timeline</h2>
          </div>
          <div className="timeline">
            {/* Timeline Item 1 - 1st Year */}
            <div className="timeline-item timeline-item-left">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-date">1st Year (A.Y. 2021 - 2022)</div>
                <h3 className="timeline-title">Programming Fundamentals</h3>
                <div className="timeline-subtitle">Computer Programming 1 & 2</div>
                <p className="timeline-desc">
                  Mastered core object-oriented programming (OOP) logic, control structures, and simple data structures.
                  Designed terminal-based software projects (such as calculators and student logs) implementing robust input validation.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 - 2nd Year */}
            <div className="timeline-item timeline-item-right">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-date">2nd Year (A.Y. 2022 - 2023)</div>
                <h3 className="timeline-title">Database-Driven Applications</h3>
                <div className="timeline-subtitle">Database Management Systems</div>
                <p className="timeline-desc">
                  Designed fully normalized SQL/MySQL databases. Created desktop application panels with local CRUD features,
                  handling schema designs, primary/foreign key connections, and efficient queries.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 - 3rd Year */}
            <div className="timeline-item timeline-item-left">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-date">3rd Year (A.Y. 2023 - 2024)</div>
                <h3 className="timeline-title">Systems Architecture & API Integration</h3>
                <div className="timeline-subtitle">Systems Integration and Architecture</div>
                <p className="timeline-desc">
                  Built connected web systems combining frontend HTML/CSS/JavaScript with backend services.
                  Integrated secure RESTful APIs, token sessions, and cross-origin communications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Expertise</span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {/* Skill 1 */}
            <div className="skill-card">
              <div className="skill-header">
                <div className="skill-icon-wrapper">
                  <CodeIcon />
                </div>
                <h3 className="skill-name">Programming Languages</h3>
              </div>
              <div className="skill-progress-container">
                <div className="skill-progress-header">
                  <span>HTML / CSS / JavaScript / TypeScript / PHP</span>
                  <span>75%</span>
                </div>
                <div className="skill-progress-bar">
                  <div 
                    className="skill-progress-fill" 
                    style={{ width: skillsLoaded ? '75%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Skill 2 */}
            <div className="skill-card">
              <div className="skill-header">
                <div className="skill-icon-wrapper">
                  <ShieldIcon />
                </div>
                <h3 className="skill-name">Network Security</h3>
              </div>
              <div className="skill-progress-container">
                <div className="skill-progress-header">
                  <span>Firewall Configuration / Auditing / Encryption</span>
                  <span>85%</span>
                </div>
                <div className="skill-progress-bar">
                  <div 
                    className="skill-progress-fill" 
                    style={{ width: skillsLoaded ? '85%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Skill 3 */}
            <div className="skill-card">
              <div className="skill-header">
                <div className="skill-icon-wrapper">
                  <DatabaseIcon />
                </div>
                <h3 className="skill-name">Database Management</h3>
              </div>
              <div className="skill-progress-container">
                <div className="skill-progress-header">
                  <span>SQL / MySQL / MongoDB / Indexing</span>
                  <span>65%</span>
                </div>
                <div className="skill-progress-bar">
                  <div 
                    className="skill-progress-fill" 
                    style={{ width: skillsLoaded ? '65%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Skill 4 */}
            <div className="skill-card">
              <div className="skill-header">
                <div className="skill-icon-wrapper">
                  <CloudIcon />
                </div>
                <h3 className="skill-name">Cloud Computing</h3>
              </div>
              <div className="skill-progress-container">
                <div className="skill-progress-header">
                  <span>AWS / Deployment / CI/CD Basics</span>
                  <span>75%</span>
                </div>
                <div className="skill-progress-bar">
                  <div 
                    className="skill-progress-fill" 
                    style={{ width: skillsLoaded ? '75%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Showcase</span>
            <h2 className="section-title">Curated Project Gallery</h2>
          </div>
          <div className="projects-grid">
            {PROJECTS_DATA.map(project => (
              <div 
                key={project.id} 
                className="project-card"
                onClick={() => handleOpenProject(project)}
                style={{ cursor: 'pointer' }}
                title="Click to view details & gallery"
              >
                <div className="project-image-wrapper">
                  <img src={project.images[0]} alt={`${project.title} Preview`} className="project-image" />
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.brief}</p>
                  <div className="project-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  <span className="project-link" style={{ marginTop: 'auto' }}>
                    View Project Details <ExternalLinkIcon />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Get in Touch</span>
            <h2 className="section-title">Contact Information</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info-list">
              <div className="contact-info-card">
                <div className="contact-icon-box">
                  <MailIcon />
                </div>
                <div className="contact-details">
                  <h4>Email Me</h4>
                  <p><a href="mailto:mark.cruz@dnsc.edu.ph">mark.cruz@dnsc.edu.ph</a></p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-box">
                  <LocationIcon />
                </div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Panabo City, Davao del Norte, Philippines</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-box">
                  <PhoneIcon />
                </div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+63 912 345 6789</p>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="form-name">Name *</label>
                    <input 
                      type="text" 
                      id="form-name" 
                      name="name" 
                      required 
                      className="form-control" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      placeholder="Your Name" 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="form-email">Email *</label>
                    <input 
                      type="email" 
                      id="form-email" 
                      name="email" 
                      required 
                      className="form-control" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="Your Email" 
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="form-subject">Subject</label>
                  <input 
                    type="text" 
                    id="form-subject" 
                    name="subject" 
                    className="form-control" 
                    value={formData.subject} 
                    onChange={handleInputChange} 
                    placeholder="Subject" 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="form-message">Message *</label>
                  <textarea 
                    id="form-message" 
                    name="message" 
                    required 
                    className="form-control" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                {formStatus && (
                  <p style={{ marginTop: '1rem', fontWeight: 600, color: formStatus.includes('successfully') ? 'var(--accent-secondary)' : 'var(--text-primary)', textAlign: 'center', fontSize: '0.95rem' }}>
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="modal-overlay" onClick={handleCloseProject}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseProject} aria-label="Close modal">
              &times;
            </button>
            <div className="modal-grid">
              {/* Left Column: Image Carousel */}
              <div className="carousel-column">
                <div className={`carousel-container ${activeProject.id === 'banana-guard' ? 'mobile-screen' : 'desktop-screen'}`}>
                  <img 
                    src={activeProject.images[currentImageIndex]} 
                    alt={`${activeProject.title} Carousel Slide`} 
                    className="carousel-image" 
                  />
                  {activeProject.images.length > 1 && (
                    <>
                      <button 
                        className="carousel-nav-btn prev-btn" 
                        onClick={handlePrevImage}
                        aria-label="Previous slide"
                      >
                        &#10094;
                      </button>
                      <button 
                        className="carousel-nav-btn next-btn" 
                        onClick={handleNextImage}
                        aria-label="Next slide"
                      >
                        &#10095;
                      </button>
                    </>
                  )}
                  {activeProject.images.length > 1 && (
                    <div className="carousel-dots">
                      {activeProject.images.map((_, index) => (
                        <button
                          key={index}
                          className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                          onClick={() => setCurrentImageIndex(index)}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Project Info */}
              <div className="modal-info-column">
                <h3 className="modal-project-title">{activeProject.title}</h3>
                
                <div className="modal-tags">
                  {activeProject.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="modal-section">
                  <h4>Overview</h4>
                  <p className="modal-desc">{activeProject.desc}</p>
                </div>

                <div className="modal-section">
                  <h4>Key Features</h4>
                  <ul className="modal-features-list">
                    {activeProject.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-actions">
                  <a 
                    href={activeProject.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn btn-primary"
                  >
                    View Repository <ExternalLinkIcon />
                  </a>
                  <button className="btn btn-outline" onClick={handleCloseProject}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <div className="container footer-content">
          <div className="logo-text">HB.Dev</div>
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href="mailto:mark.cruz@dnsc.edu.ph" className="social-link" aria-label="Email">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
          <div className="copyright">
            &copy; {new Date().getFullYear()} Homer Batawang. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
