import React from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import './ContactUs.css';

function ContactUs() {
  return (
    <section className="contact-page py-100">
      <Container>
        {/* Section Title */}
        <div className="section-intro position-relative mb-5">
          <h1 className="bg-letter">C</h1>
          <h2 className="section-title">Contact Us.</h2>
        </div>

        <Row className="justify-content-between align-items-center">
          {/* Left Side: Text Info */}
          <Col lg={5} className="mb-5 mb-lg-0">
            <h3 className="contact-heading">Let's build something <span className="text-gradient">great</span> together.</h3>
            <p className="contact-sub">
              Whether you have a question or just want to say hi, my inbox is always open.
            </p>
            
            <div className="contact-details mt-4">
              <div className="c-info">
                <h6>Email Me:</h6>
                <p>uzairahmad6@gmail.com</p>
              </div>
              <div className="c-info mt-3">
                <h6>Location:</h6>
                <p>Punjab, Pakistan</p>
              </div>
            </div>
          </Col>

          {/* Right Side: Contact Form */}
          <Col lg={6}>
            <div className="contact-form-card">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control type="text" placeholder="Enter name" className="custom-input" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control type="email" placeholder="Email" className="custom-input" />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Form.Group className="mb-4">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" placeholder="How can I help?" className="custom-input" />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Your message here..." className="custom-input" />
                </Form.Group>

                <button type="submit" className="send-btn">SEND MESSAGE</button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ContactUs;