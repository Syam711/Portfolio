import React, { useState, useEffect } from 'react';
import './App.css';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-brand">
          <a href="#home" className="brand-name">Syam Kumar</a>
        </div>
        <div className="nav-links">
          <NavLink href="#about" text="About" />
          <NavLink href="#education" text="Education" />
          <NavLink href="#experience" text="Experience" />
          <NavLink href="#projects" text="Projects" />
          <NavLink href="#skills" text="Skills" />
          <NavLink href="#contact" text="Contact" />
        </div>
        <div className="nav-social">
          <SocialLink icon="github" url="https://github.com/Syam711" />
          <SocialLink icon="linkedin" url="https://linkedin.com/in/basyamsyamkumar" />
          <SocialLink icon="envelope" url="mailto:bashyamshyam123@gmail.com" />
        </div>
      </nav>

      {/* Sidebar */}
      <aside className="sidebar">
        <SocialLink icon="github" url="https://github.com/Syam711" />
        <SocialLink icon="linkedin" url="https://linkedin.com/in/basyamsyamkumar" />
        <SocialLink icon="envelope" url="mailto:bashyamshyam123@gmail.com" />
      </aside>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="gradient-background"></div>
        <div className="hero-content">
          <h1 className="hero-greeting">Hi, I'm Syam Kumar</h1>
          <h2 className="hero-title">Transforming Ideas into Interactive Reality</h2>
          <p className="hero-subtitle">
            A passionate Backend Developer from Tirupati, India. Dedicated to turning innovative ideas into beautiful, high-performance digital solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects <i className="ti ti-arrow-right"></i>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact me
            </a>
          </div>
          <div className="hero-social">
            <SocialLink icon="github" url="https://github.com/Syam711" />
            <SocialLink icon="linkedin" url="https://linkedin.com/in/basyamsyamkumar" />
            <SocialLink icon="envelope" url="mailto:bashyamshyam123@gmail.com" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="section-header">
          <h1>About me</h1>
          <div className="section-underline"></div>
        </div>

        <div className="about-container">
          <div className="about-image-block">
            <div className="image-placeholder">
              {/* Replace with actual image */}
            </div>
          </div>

          <div className="about-text-block">
            <div className="about-text-content">
              <p>
                Hello! I'm Basyam Syam Kumar, a Computer Science student specializing in Artificial Intelligence and Machine Learning at Sri Venkateswara College of Engineering, Tirupati. I'm an aspiring Backend Engineer with a strong passion for building reliable, efficient, and well-structured systems that power meaningful applications.
              </p>

              <p>
                My core strengths lie in Python, Java, and problem-solving, which I've applied through various academic and personal projects involving data-driven solutions and web development. I enjoy exploring new technologies, learning how different systems work together, and continuously improving my technical and analytical skills.
              </p>

              <p>
                Beyond coding, I love reading comics and cooking, activities that help me stay creative and balanced. I'm eager to contribute my skills to innovative projects, grow as a developer, and collaborate with others to turn great ideas into impactful solutions.
              </p>

              <div className="about-info">
                <InfoCard label="Name" value="Basyam Syam Kumar" />
                <InfoCard label="Email" value="bashyamshyam123@gmail.com" />
                <InfoCard label="Location" value="Tirupati, India" />
                <InfoCard label="Availability" value="Open to opportunities" highlight />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <div className="section-header">
          <h1>Education</h1>
          <div className="section-underline"></div>
        </div>

        <div className="education-cards">
          <EducationCard
            degree="Bachelor of Technology"
            institution="Sri Venkateswara College of Engineering"
            period="2021 - 2025"
            details={[
              { label: 'Branch', value: 'Computer Science & Engineering' },
              { label: 'Specialization', value: 'Artificial Intelligence & Machine Learning' },
              { label: 'CGPA', value: '9.10 / 10.0' },
              { label: 'Location', value: 'Tirupati, Andhra Pradesh' },
            ]}
          />
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="section-header">
          <h1>Work Experience</h1>
          <div className="section-underline"></div>
        </div>

        <div className="experience-cards">
          <ExperienceCard
            role="Systems Engineer"
            company="Tata Consultancy Services"
            period="Feb 2026 – Present"
            description="Developing cutting-edge computer vision solutions and optimizing system performance for enterprise applications."
            achievements={[
              'Developed PPE detection application using YOLO models for real-time object detection.',
              'Achieved mAP@0.5 of 0.891, precision of 0.883, and real-time inference at 28 FPS.',
              'Implemented robust system architecture for enterprise-level deployment.',
            ]}
          />
          <ExperienceCard
            role="Technical Mentor"
            company="FACE Prep"
            period="Jan 2025 - Apr 2025"
            description="Focused on technical education and content quality assurance, guiding students in problem-solving."
            achievements={[
              'Conducted training sessions on DSA, Aptitude, and technical topics.',
              'Mentored students to enhance problem-solving and technical proficiency.',
              'Reviewed and validated course content with edge case testing.',
            ]}
          />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="section-header">
          <h1>My Projects</h1>
          <div className="section-underline"></div>
        </div>

        <div className="projects-grid">
          <ProjectCard
            title="Prompt2Quiz"
            description="AI-driven quiz generator with modular React frontend and custom hooks."
            skills={['React', 'Django', 'GenAI', 'Render', 'PostgreSQL', 'Redis']}
            link="https://github.com/Syam711/quizz"
          />
          <ProjectCard
            title="Image Enhancer"
            description="Web app for real-time image super-resolution using EDSR model."
            skills={['Django', 'PyTorch', 'Deep Learning', 'HTML', 'CSS', 'JavaScript']}
            link="https://github.com/Syam711/Image-Enhancer"
          />
          <ProjectCard
            title="To Do List"
            description="Task management application with intuitive interface."
            skills={['Django', 'Python', 'HTML', 'CSS']}
            link="https://github.com/Syam711/practice1/todolist"
          />
          <ProjectCard
            title="Simple Calculator"
            description="Interactive calculator demonstrating DOM manipulation."
            skills={['HTML', 'CSS', 'JavaScript']}
            link="#"
          />
          <ProjectCard
            title="Amazon Home Page"
            description="Pixel-perfect replica of Amazon homepage."
            skills={['HTML', 'CSS']}
            link="#"
          />
          <ProjectCard
            title="Shop Buddy"
            description="E-commerce interface with JavaScript interactions."
            skills={['HTML', 'CSS', 'JavaScript']}
            link="#"
          />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="section-header">
          <h1>Technical Skills</h1>
          <div className="section-underline"></div>
        </div>

        <div className="skills-grid">
          <SkillCategory
            title="Programming Languages"
            skills={['Python', 'Java', 'JavaScript', 'SQL']}
          />
          <SkillCategory
            title="Web & Frameworks"
            skills={['HTML', 'CSS', 'React', 'Django', 'Django REST Framework', 'Bootstrap']}
          />
          <SkillCategory
            title="Databases & Tools"
            skills={['MySQL', 'SQLite', 'PostgreSQL', 'Oracle SQL', 'Redis']}
          />
          <SkillCategory
            title="AI & Machine Learning"
            skills={['PyTorch', 'TensorFlow', 'YOLO', 'GenAI', 'Deep Learning', 'Computer Vision']}
          />
          <SkillCategory
            title="Tools & Technologies"
            skills={['Git', 'GitHub Actions', 'REST APIs', 'Render', 'Celery', 'DSA']}
          />
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="achievements">
        <div className="section-header">
          <h1>Achievements & Recognition</h1>
          <div className="section-underline"></div>
        </div>

        <div className="achievements-grid">
          <AchievementCard
            icon="trophy"
            title="GATE 2026 Ranking"
            description="Ranked 5159 in GATE Computer Science 2026."
          />
          <AchievementCard
            icon="code"
            title="LeetCode"
            description="Solved 350+ problems on LeetCode."
          />
          <AchievementCard
            icon="star"
            title="Academic Excellence"
            description="Maintained a CGPA of 9.10/10.0."
          />
          <AchievementCard
            icon="microchip"
            title="Computer Vision Excellence"
            description="PPE detection achieving mAP@0.5 of 0.891."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <h1>Get In Touch</h1>
          <div className="section-underline"></div>
        </div>

        <p className="contact-intro">
          I'm always interested in hearing about new opportunities and projects. Feel free to reach out!
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <ContactItem icon="envelope" label="Email" value="bashyamshyam123@gmail.com" link="mailto:bashyamshyam123@gmail.com" />
            <ContactItem icon="phone" label="Phone" value="+91 70936 55660" link="tel:+917093655660" />
            <ContactItem icon="map-pin" label="Location" value="Tirupati, Andhra Pradesh, India" />
            <ContactItem icon="briefcase" label="Availability" value="Open to opportunities" />
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>

        <div className="social-section">
          <p>Connect with me on social media:</p>
          <div className="social-links">
            <SocialLink icon="github" url="https://github.com/Syam711" />
            <SocialLink icon="linkedin" url="https://linkedin.com/in/basyamsyamkumar" />
            <SocialLink icon="envelope" url="mailto:bashyamshyam123@gmail.com" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Basyam Syam Kumar. All rights reserved. | Crafted with <span className="heart">❤️</span> by me</p>
      </footer>
    </div>
  );
};

// Navigation Link Component with Hover Animation
const NavLink = ({ href, text }) => (
  <a href={href} className="nav-link">
    {text}
  </a>
);

// Social Link Component
const SocialLink = ({ icon, url }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={icon}>
    <i className={`ti ti-${icon}`}></i>
  </a>
);

// Info Card Component
const InfoCard = ({ label, value, highlight }) => (
  <div className={`info-card ${highlight ? 'highlight' : ''}`}>
    <p className="info-label">{label}</p>
    <p className="info-value">{value}</p>
  </div>
);

// Education Card Component
const EducationCard = ({ degree, institution, period, details }) => (
  <div className="edu-card">
    <div className="edu-header">
      <div className="edu-title">
        <h2>{degree}</h2>
        <h3>{institution}</h3>
      </div>
      <span className="edu-period">{period}</span>
    </div>
    <hr />
    <div className="edu-details">
      {details.map((detail, idx) => (
        <div key={idx} className="detail-item">
          <p><strong>{detail.label}:</strong> {detail.value}</p>
        </div>
      ))}
    </div>
  </div>
);

// Experience Card Component
const ExperienceCard = ({ role, company, period, description, achievements }) => (
  <div className="exp-card">
    <div className="exp-header">
      <div className="exp-title">
        <h2>{role}</h2>
        <h3>{company}</h3>
      </div>
      <span className="exp-period">{period}</span>
    </div>
    <hr />
    <p className="exp-description">{description}</p>
    <ul className="exp-achievements">
      {achievements.map((achievement, idx) => (
        <li key={idx}>{achievement}</li>
      ))}
    </ul>
  </div>
);

// Project Card Component
const ProjectCard = ({ title, description, skills, link }) => (
  <div className="project-card">
    <div className="project-header">
      <h3>{title}</h3>
    </div>
    <p className="project-description">{description}</p>
    <div className="project-skills">
      {skills.map((skill, idx) => (
        <span key={idx} className="skill-badge">{skill}</span>
      ))}
    </div>
    <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
      <i className="ti ti-github"></i> View Code
    </a>
  </div>
);

// Skill Category Component
const SkillCategory = ({ title, skills }) => (
  <div className="skill-category">
    <h3>{title}</h3>
    <div className="skill-tags">
      {skills.map((skill, idx) => (
        <span key={idx} className="skill-tag">{skill}</span>
      ))}
    </div>
  </div>
);

// Achievement Card Component
const AchievementCard = ({ icon, title, description }) => (
  <div className="achievement-card">
    <div className="achievement-icon">
      <i className={`ti ti-${icon}`}></i>
    </div>
    <div className="achievement-content">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  </div>
);

// Contact Item Component
const ContactItem = ({ icon, label, value, link }) => (
  <div className="contact-item">
    <div className="contact-icon">
      <i className={`ti ti-${icon}`}></i>
    </div>
    <div className="contact-text">
      <h3>{label}</h3>
      {link ? (
        <a href={link}>{value}</a>
      ) : (
        <p>{value}</p>
      )}
    </div>
  </div>
);

export default Portfolio;
