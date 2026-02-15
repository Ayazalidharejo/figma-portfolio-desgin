import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import ContactUs from './ContactUs';
import './Home.css';

// --- DATA CONFIGURATION ---
const skillData = [
  { label: "Working Process", value: "99%", dash: "99, 100" },
  { label: "Honesty & Integrity", value: "96%", dash: "96, 100" },
  { label: "Quality Commitment", value: "91%", dash: "91, 100" },
  { label: "User Experience", value: "88%", dash: "88, 100" }
];

const references = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "CEO, TechFlow",
    text: "Uzair is an exceptional designer. His eye for detail and user experience is truly world-class.",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Sara Williams",
    role: "Product Manager",
    text: "Working with Ahmad was a breeze. He transformed our complex app into a simple, beautiful UI.",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  }
];

const projects = [
  { id: "01", title: "Garagiyo", desc: '"A cars show case app"', sub: "Based on car community", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=500" },
  { id: "02", title: "My Food locator", desc: '"A food delivery app"', sub: "", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500" },
  { id: "03", title: "Ramp Radar", desc: '"A Ramp assist slot app"', sub: "Live on Playstore", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500" },
  { id: "04", title: "Dev Ai", desc: '"An AI assist app helps to code faster"', sub: "", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=500" }
];

const desktopProjects = [
  { id: "01", title: "Cyber Security", desc: '"Protecting individuals and businesses"', img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800", fullView: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200" },
  { id: "02", title: "Maximum Law court", desc: '"Legal terms and lawyer protection"', img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800", fullView: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200" }
];

function Home() {
  return (
    <div className="portfolio-main">
      
      {/* --- HERO SECTION --- */}
      <section id="home" className="hero-wrapper">
        <Container className="position-relative min-vh-100">
          <div className="hero-top-flex">
            <div className="intro-text">
              <h5 className="greet">HELLO I'M UZAIR</h5>
              <h1 className="main-name">AHMAD, A UI/UX <br /> DESIGNER!</h1>
            </div>
            
            <div className="bio-box text-lg-end">
              <p className="description">I focus on creating high-quality, clean, and user-friendly interfaces for digital products.</p>
              <div className="social-wrap">
                <span className="follow-label">FOLLOW ME:</span>
                <div className="social-icons">
                  <Github size={18} /> <Twitter size={18} /> <Linkedin size={18} /> <Instagram size={18} />
                </div>
              </div>
              <button className="hire-btn-gradient">HIRE ME</button>
            </div>
          </div>

          <div className="visual-center">
            <div className="text-layer-back">
              <h1 className="giant-text">DE <span className="image-gap"></span> ER</h1>
            </div>
            <img src="man.png" alt="Uzair Ahmad" className="hero-png-main" />
            <div className="text-layer-front">
              <h1 className="giant-text">SIGN</h1>
            </div>
          </div>
        </Container>
      </section>

      {/* --- ABOUT / SKILLS SECTION --- */}
      <section id="about" className="skills-section py-100">
        <Container>
          <div className="section-intro position-relative mb-5">
            <h1 className="bg-letter">S</h1>
            <h2 className="section-title">Skills score.</h2>
          </div>
          <Row className="g-5">
            {skillData.map((skill, index) => (
              <Col key={index} md={3} xs={6} className="text-center">
                <div className="skill-item">
                  <svg viewBox="0 0 36 36" className="circular-chart">
                    <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="circle-progress" strokeDasharray={skill.dash} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <text x="18" y="20.35" className="percentage">{skill.value}</text>
                  </svg>
                  <p className="skill-name mt-3">{skill.label}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- WORK SECTION --- */}
      <section id="work" className="work-section py-100">
        <Container>
          <div className="section-intro position-relative mb-5">
            <h1 className="bg-letter">P</h1>
            <h2 className="section-title">Past work,</h2>
          </div>
          <h3 className="category-title text-center mb-5">Mobile Applications</h3>
          <div className="projects-grid">
            {projects.map((item, index) => (
              <div key={item.id} className={`project-card card-${index + 1}`}>
                <div className="project-img-wrap">
                  <span className="bg-number">{item.id}</span>
                  <img src={item.img} alt={item.title} className="app-img" />
                </div>
                <div className="project-info mt-3">
                  <h5 className="p-title">{item.title}</h5>
                  <p className="p-desc">{item.desc}</p>
                  {item.sub && <p className="p-sub">{item.sub}</p>}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* --- DESKTOP SECTION --- */}
      <section className="desktop-section py-100">
        <Container>
          <h3 className="category-title text-center mb-5">Desktop websites</h3>
          {desktopProjects.map((web) => (
            <div key={web.id} className="desktop-project-item mb-150">
              <div className="mockup-container">
                <div className="mockup-frame">
                  <img src={web.img} alt={web.title} className="web-img" />
                </div>
                <span className="bg-number-lg">{web.id}</span>
              </div>
              <div className="web-details text-center mt-4">
                <h4 className="web-title">{web.title}</h4>
                <p className="web-desc">{web.desc}</p>
              </div>
              <div className="full-preview mt-5">
                <img src={web.fullView} alt="Full Preview" className="preview-img" />
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* --- REFERENCE SECTION --- */}
      <section id="reference" className="reference-section py-100">
        <Container>
          <div className="section-intro position-relative mb-5">
            <h1 className="bg-letter">R</h1>
            <h2 className="section-title">Reference.</h2>
          </div>
          <Row className="justify-content-center mt-5">
            <Col lg={10}>
              <div className="testimonial-container">
                {references.map((ref, index) => (
                  <div key={ref.id} className={`testimonial-card card-style-${index + 1}`}>
                    <div className="quote-icon">"</div>
                    <p className="ref-text">{ref.text}</p>
                    <div className="ref-user">
                      <img src={ref.img} alt={ref.name} className="ref-avatar" />
                      <div className="ref-info">
                        <h6 className="ref-name">{ref.name}</h6>
                        <span className="ref-role">{ref.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="deco-stars"><span>★</span><span>★</span><span>★</span></div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
       {/* Contact Form  */}
        <section id="contact">
  <ContactUs />
</section>
    </div>
  );
}

export default Home;