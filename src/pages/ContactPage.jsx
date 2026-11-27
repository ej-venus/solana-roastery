import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { STORE_INFO } from '../data/storeData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact Page featuring hypothetical store contact/location details and an interactive contact form.
 */
function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedName, setSubmittedName] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(formData.fullName.trim() || 'Friend');
    setFormData(INITIAL_FORM);
  };

  return (
    <section className="py-5">
      <Container>
        <div className="mb-5">
          <span className="solana-eyebrow mb-2">Get in Touch</span>
          <h1 className="display-5 fw-bold mb-2">Contact Us</h1>
          <p className="text-solana-muted mb-0" style={{ maxWidth: '40rem' }}>
            Have questions about roast profiles, wholesale campus pop-ups, or local Iloilo pickups?
            Reach out to our team below.
          </p>
        </div>

        <Row className="g-4 align-items-stretch">
          {/* Contact & Location Info */}
          <Col lg={5}>
            <Card className="solana-surface-panel h-100 border-0 shadow-sm p-2">
              <Card.Body className="p-4 d-flex flex-column justify-content-between gap-4">
                <div>
                  <h2 className="h4 font-display mb-3">Roastery &amp; Pickup Counter</h2>
                  <p className="small text-solana-muted mb-4">
                    Visit our hypothetical flagship tasting counter and roast room in the heart of
                    Iloilo City.
                  </p>

                  <div className="d-flex flex-column gap-3 small">
                    <div>
                      <strong className="d-block text-uppercase text-solana-muted mb-1">
                        Store Location
                      </strong>
                      <span>{STORE_INFO.address}</span>
                    </div>

                    <div>
                      <strong className="d-block text-uppercase text-solana-muted mb-1">
                        Phone &amp; Mobile
                      </strong>
                      <div>Landline: {STORE_INFO.phone}</div>
                      <div>Mobile: {STORE_INFO.mobile}</div>
                    </div>

                    <div>
                      <strong className="d-block text-uppercase text-solana-muted mb-1">
                        Email Support
                      </strong>
                      <span>{STORE_INFO.email}</span>
                    </div>

                    <div>
                      <strong className="d-block text-uppercase text-solana-muted mb-1">
                        Operating Hours
                      </strong>
                      <span>{STORE_INFO.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-3" style={{ backgroundColor: 'var(--solana-linen)' }}>
                  <strong className="d-block small mb-1">Campus &amp; Local Pickup</strong>
                  <p className="small text-solana-muted mb-0">{STORE_INFO.pickupNote}</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Form */}
          <Col lg={7}>
            <Card className="solana-surface-panel h-100 border-0 shadow-sm p-2">
              <Card.Body className="p-4">
                <h2 className="h4 font-display mb-3">Send Us a Message</h2>

                {submittedName && (
                  <Alert
                    variant="success"
                    dismissible
                    onClose={() => setSubmittedName('')}
                    className="mb-4"
                  >
                    Thank you, <strong>{submittedName}</strong>! Your message has been received by
                    the {STORE_INFO.brandName} team. We&apos;ll reply within 24 hours.
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group controlId="contactFullName">
                        <Form.Label className="small fw-semibold">Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="fullName"
                          placeholder="e.g., Juan Dela Cruz"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group controlId="contactEmail">
                        <Form.Label className="small fw-semibold">Email Address</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col xs={12}>
                      <Form.Group controlId="contactSubject">
                        <Form.Label className="small fw-semibold">Subject</Form.Label>
                        <Form.Control
                          type="text"
                          name="subject"
                          placeholder="Bean inquiry, brew advice, or order question"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col xs={12}>
                      <Form.Group controlId="contactMessage">
                        <Form.Label className="small fw-semibold">Message</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={5}
                          name="message"
                          placeholder="Tell us how we can help..."
                          value={formData.message}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col xs={12} className="pt-2">
                      <Button type="submit" className="btn-solana-primary px-4 py-2">
                        Send Message
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ContactPage;
