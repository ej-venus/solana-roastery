import { Badge, Card, Col, Container, Row } from 'react-bootstrap';
import { OUR_STORY, TEAM_MEMBERS } from '../data/storeData';

/**
 * About Page presenting the founders' origin story and brief profiles of the group members.
 */
function AboutPage() {
  return (
    <>
      <section className="py-5 solana-hero">
        <Container className="py-2">
          <Row className="justify-content-center">
            <Col lg={9} className="text-center">
              <span className="solana-eyebrow mb-3">About Solana Roastery</span>
              <h1 className="display-5 fw-bold mb-3">
                Brewed from Friendship, Curiosity &amp; Pride in Local Harvests
              </h1>
              <p className="lead text-solana-muted mb-0">
                Meet the student-founders behind our Iloilo City specialty coffee roastery and how a
                shared study table sparked our storefront.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Inspiration Story */}
      <section className="py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={9}>
              <div className="solana-surface-panel p-4 p-md-5 shadow-sm">
                <span className="solana-eyebrow mb-3">Our Inspiration</span>
                <h2 className="h3 font-display mb-4">
                  How Late-Night Lab Projects Inspired a Specialty Coffee Shop
                </h2>
                {OUR_STORY.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`lh-lg text-solana-muted ${
                      index === OUR_STORY.length - 1 ? 'mb-0' : 'mb-3'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Owners / Group Members */}
      <section className="py-5 solana-linen-band">
        <Container>
          <div className="text-center mb-5">
            <span className="solana-eyebrow mb-2">The Group Behind the Beans</span>
            <h2 className="display-6 fw-bold mb-2">Meet the Owners</h2>
            <p className="text-solana-muted mb-0">
              Four IT collaborators bringing small-batch roasting and thoughtful brewing tools online.
            </p>
          </div>

          <Row xs={1} md={2} className="g-4">
            {TEAM_MEMBERS.map((member) => (
              <Col key={member.name}>
                <Card className="solana-card h-100 p-2">
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="solana-avatar" aria-hidden="true">
                        {member.initials}
                      </div>
                      <div>
                        <Card.Title as="h3" className="h5 font-display mb-1">
                          {member.name}
                        </Card.Title>
                        <Badge bg="" className="solana-badge">
                          {member.role}
                        </Badge>
                      </div>
                    </div>

                    <Card.Text className="text-solana-muted small lh-base mb-3">
                      {member.bio}
                    </Card.Text>

                    <div className="pt-2 border-top small">
                      <span className="fw-semibold">Go-To Cup:</span>{' '}
                      <span className="text-solana-muted">{member.favoriteDrink}</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default AboutPage;
