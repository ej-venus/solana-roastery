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
                Meet the founder behind our Iloilo City specialty coffee roastery and how a study
                desk experiment sparked our storefront.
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

      {/* Owner Section */}
      <section className="py-5 solana-linen-band">
        <Container>
          <div className="text-center mb-5">
            <span className="solana-eyebrow mb-2">Behind the Beans</span>
            <h2 className="display-6 fw-bold mb-2">Meet the Owner</h2>
            <p className="text-solana-muted mb-0">
              Bringing small-batch Philippine roasting and thoughtful brewing tools online.
            </p>
          </div>

          <Row className="justify-content-center">
            {TEAM_MEMBERS.map((member) => (
              <Col lg={8} key={member.name}>
                <Card className="solana-card overflow-hidden">
                  <Row className="g-0 align-items-center">
                    <Col sm={5} md={4} className="bg-light">
                      <div className="solana-owner-photo-wrap">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="solana-owner-photo"
                        />
                      </div>
                    </Col>

                    <Col sm={7} md={8}>
                      <Card.Body className="p-4 p-md-5">
                        <Badge bg="" className="solana-badge mb-2">
                          {member.role}
                        </Badge>
                        <Card.Title as="h3" className="h3 font-display mb-3">
                          {member.name}
                        </Card.Title>

                        <Card.Text className="text-solana-muted lh-base mb-4">
                          {member.bio}
                        </Card.Text>

                        <div className="pt-3 border-top small">
                          <span className="fw-semibold">Go-To Cup:</span>{' '}
                          <span className="text-solana-muted">{member.favoriteDrink}</span>
                        </div>
                      </Card.Body>
                    </Col>
                  </Row>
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
