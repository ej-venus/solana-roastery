import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { HERO_MEDIA, PRODUCTS } from '../data/storeData';

/**
 * Landing page featuring a Call-To-Action advertising our flagship product,
 * brand highlights, and featured products linking directly to their Product Pages.
 */
function HomePage() {
  const featuredProducts = PRODUCTS.filter((item) => item.featured);
  const flagshipProduct = PRODUCTS[0];

  return (
    <>
      {/* Hero / CTA Section */}
      <section className="solana-hero py-5 py-lg-6">
        <Container className="py-3 py-lg-4">
          <Row className="align-items-center gy-5">
            <Col lg={6}>
              <span className="solana-eyebrow mb-3">
                Featured Roast &bull; Small-Batch Iloilo Craft
              </span>
              <h1 className="display-4 fw-bold mb-3 lh-sm">
                Bold Philippine Coffee, Roasted for Everyday Rituals.
              </h1>
              <p className="lead text-solana-muted mb-4">
                Meet our flagship <strong>{flagshipProduct.name}</strong> — slow-roasted in Iloilo City
                for rich dark chocolate depth and zero harsh bitterness. Ready to brew at home?
              </p>

              <div className="d-flex flex-wrap gap-3 align-items-center mb-4">
                <Button
                  as={Link}
                  to={`/product/${flagshipProduct.id}`}
                  className="btn-solana-primary px-4 py-2"
                >
                  View Featured Product
                </Button>
                <Button as={Link} to="/shop" className="btn-solana-outline px-4 py-2">
                  Browse Full Shop
                </Button>
              </div>

              <div className="d-flex flex-wrap gap-4 pt-2 small text-solana-muted">
                <div>
                  <strong className="d-block text-dark fs-6">100% Local</strong>
                  Philippine Highland Beans
                </div>
                <div>
                  <strong className="d-block text-dark fs-6">Roasted Weekly</strong>
                  Peak Freshness Guaranteed
                </div>
                <div>
                  <strong className="d-block text-dark fs-6">6 Essentials</strong>
                  Beans, Gear &amp; Stoneware
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="solana-hero-media">
                <img
                  src={HERO_MEDIA}
                  alt="Artisanal pour-over coffee brewing with Solana Roastery beans"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Brand Pillars */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <Card className="solana-surface-panel h-100 border-0 shadow-sm p-2">
                <Card.Body>
                  <Badge bg="" className="solana-badge mb-3">
                    01 &bull; Direct Origin
                  </Badge>
                  <h2 className="h5 font-display mb-2">Partnered with Local Growers</h2>
                  <p className="text-solana-muted small mb-0">
                    Every roast highlights ethical harvests from Batangas, Sagada, and Mt. Apo
                    farming communities across the Philippines.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="solana-surface-panel h-100 border-0 shadow-sm p-2">
                <Card.Body>
                  <Badge bg="" className="solana-badge mb-3">
                    02 &bull; Small-Batch Roast
                  </Badge>
                  <h2 className="h5 font-display mb-2">Balanced Flavor Profiles</h2>
                  <p className="text-solana-muted small mb-0">
                    We roast in micro-lots every Monday so each pouch arrives vibrant, aromatic, and
                    easy to dial in for any brewer.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="solana-surface-panel h-100 border-0 shadow-sm p-2">
                <Card.Body>
                  <Badge bg="" className="solana-badge mb-3">
                    03 &bull; Thoughtful Gear
                  </Badge>
                  <h2 className="h5 font-display mb-2">Built for Slow Mornings</h2>
                  <p className="text-solana-muted small mb-0">
                    Pair fresh beans with stoneware drippers, precision gooseneck kettles, and
                    hand-glazed mugs crafted to last.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5 solana-linen-band">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <span className="solana-eyebrow mb-2">Curated Favorites</span>
              <h2 className="display-6 fw-bold mb-1">Featured Storefront Picks</h2>
              <p className="text-solana-muted mb-0">
                Explore our most-loved roasts and brewing essentials.
              </p>
            </div>
            <Button as={Link} to="/shop" className="btn-solana-outline">
              See All 6 Products
            </Button>
          </div>

          <Row xs={1} md={2} lg={3} className="g-4">
            {featuredProducts.map((product) => (
              <Col key={product.id}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Story Teaser CTA */}
      <section className="py-5">
        <Container>
          <div className="solana-surface-panel p-4 p-lg-5 text-center">
            <span className="solana-eyebrow mb-2">Our Student-Founded Roastery</span>
            <h2 className="h2 font-display mb-3">Born Between Lab Deadlines in Iloilo City</h2>
            <p className="text-solana-muted mx-auto mb-4" style={{ maxWidth: '42rem' }}>
              Solana Roastery started in Iloilo City with a simple goal: bring honest, flavorful
              Filipino coffee to late-night study sessions and slow weekend mornings.
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Button as={Link} to="/about" className="btn-solana-primary">
                Meet the Owner
              </Button>
              <Button as={Link} to="/contact" className="btn-solana-outline">
                Visit or Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default HomePage;
