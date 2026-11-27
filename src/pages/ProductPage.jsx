import { useState } from 'react';
import { Badge, Breadcrumb, Button, Col, Container, Form, ListGroup, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/storeData';

/**
 * Individual Product Page showing full description, specifications,
 * and a layout-only Add to Cart button (no action on click per requirements).
 */
function ProductPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find((item) => item.id === id);

  if (!product) {
    return (
      <section className="py-5">
        <Container className="text-center py-5">
          <div className="solana-surface-panel p-5 mx-auto" style={{ maxWidth: '34rem' }}>
            <h1 className="h3 font-display mb-3">Product Not Found</h1>
            <p className="text-solana-muted mb-4">
              We couldn&apos;t find the item you&apos;re looking for. Browse our full collection to
              discover freshly roasted beans and brewing gear.
            </p>
            <Button as={Link} to="/shop" className="btn-solana-primary">
              Back to Shop
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-5">
      <Container>
        <Breadcrumb className="mb-4 small">
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/shop' }}>
            Shop
          </Breadcrumb.Item>
          <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
        </Breadcrumb>

        <Row className="g-5 align-items-start">
          <Col lg={6}>
            <div className="solana-product-frame shadow-sm">
              <img src={product.image} alt={product.name} />
            </div>
          </Col>

          <Col lg={6}>
            <Badge bg="" className="solana-badge mb-3">
              {product.category}
            </Badge>
            <h1 className="display-6 fw-bold mb-2">{product.name}</h1>
            <p className="text-solana-muted mb-3">{product.unit}</p>

            <div className="solana-price fs-2 mb-4">₱{product.price.toLocaleString()}.00</div>

            <p className="fs-6 lh-lg mb-4">{product.description}</p>

            <div className="mb-4">
              <h2 className="h6 text-uppercase fw-bold text-solana-muted mb-2">Why We Love It</h2>
              <ul className="mb-0 ps-3 d-flex flex-column gap-1">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="small">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Layout-only Quantity & Add to Cart controls */}
            <div className="solana-surface-panel p-3 p-sm-4 mb-4">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <Form.Group controlId="productQuantity" className="d-flex align-items-center gap-2">
                  <Form.Label className="mb-0 small fw-semibold">Qty</Form.Label>
                  <Form.Select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    style={{ width: '5rem' }}
                    aria-label="Quantity"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Button
                  type="button"
                  className="btn-solana-primary flex-grow-1 py-2"
                  onClick={() => {
                    // Intentionally does nothing when clicked (layout-only per specification)
                  }}
                >
                  Add to Cart
                </Button>
              </div>
            </div>

            <div className="mb-4">
              <h2 className="h6 text-uppercase fw-bold text-solana-muted mb-2">Specifications</h2>
              <ListGroup variant="flush" className="solana-surface-panel overflow-hidden">
                {Object.entries(product.specs).map(([label, value]) => (
                  <ListGroup.Item
                    key={label}
                    className="d-flex justify-content-between gap-3 bg-transparent py-2 px-3 small"
                  >
                    <span className="fw-semibold text-solana-muted">{label}</span>
                    <span className="text-end">{value}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>

            <Button as={Link} to="/shop" className="btn-solana-outline btn-sm">
              &larr; Back to All Products
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ProductPage;
