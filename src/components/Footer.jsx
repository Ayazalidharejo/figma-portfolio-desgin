import React from 'react';
// Yeh line missing thi, iske baghair Container/Row/Col kaam nahi karte
import { Container, Row, Col } from 'react-bootstrap'; 

function Footer() {
  return (
    <footer className="footer-section">
      <Container className="text-center">
        <div className="consult-box">
          <h2>Have an Idea? Let's consult on it.</h2>
          <p>Drop a message for a free discussion</p>
          <button className="whatsapp-btn">WHATSAPP</button>
        </div>

        <Row className="footer-bottom text-start g-4">
          <Col md={4}>
            <div className="contact-item">
              <div className="status-indicator">
                <span className="dot"></span>
                <h6>CONTACT ME:</h6>
              </div>
              <p>+92-3114123564</p>
            </div>
          </Col>
          
          <Col md={4}>
            <div className="contact-item">
              <h6>LINKEDIN:</h6>
              <p>
                <a href="https://linkedin.com/in/uzair-ahmad-uizdesign" target="_blank" rel="noreferrer">
                  linkedin.com/in/uzair-ahmad
                </a>
              </p>
            </div>
          </Col>
          
          <Col md={4} className="text-md-end">
            <div className="contact-item">
              <h6>EMAIL ADDRESS:</h6>
              <p>uzairahmad6@gmail.com</p>
              <div className="credit-text">
                <span>© 2024 UZAIR AHMAD</span>
                <br />
                <span>DESIGN PORTFOLIO</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;