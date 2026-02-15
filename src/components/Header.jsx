import React, { useState, useEffect } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
// import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener taake header background change ho sake
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      className={`custom-header fixed-top ${scrolled ? 'header-scrolled' : ''}`}
    >
      <Container>
        {/* Logo or Brand Name */}
        <Navbar.Brand href="#home" className="text-white fw-bold">UZAIR.</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* Smooth Scroll Links using ID */}
            <Nav.Link href="#home" className="header-link">Home</Nav.Link>
            <Nav.Link href="#about" className="header-link">About</Nav.Link>
            <Nav.Link href="#work" className="header-link">Past Work</Nav.Link>
            <Nav.Link href="#reference" className="header-link">Reviews</Nav.Link>

            {/* Action Button */}

            <div className="ms-lg-4">
              {/* Ye href upar wali ID (#contact) se match kar raha hai */}
              <a href="#contact" className="header-cta-btn-link">
                <button className="header-cta-btn">Hire Me</button>
              </a>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;