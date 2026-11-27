import { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/storeData';

const CATEGORIES = ['All', 'Coffee Beans', 'Brewing Gear', 'Drinkware'];

/**
 * Store catalog displaying all 6 themed coffee & brewing products with category filtering.
 */
function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  return (
    <section className="py-5">
      <Container>
        <div className="mb-4 pb-3 border-bottom d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3">
          <div>
            <span className="solana-eyebrow mb-2">The Pantry &amp; Hardware</span>
            <h1 className="display-5 fw-bold mb-2">Shop Solana Roastery</h1>
            <p className="text-solana-muted mb-0">
              Small-batch single-origin Philippine roasts, cold brew packs, and handcrafted brewing gear.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2 align-items-center" role="group" aria-label="Filter products by category">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                type="button"
                variant="light"
                onClick={() => setSelectedCategory(category)}
                className={`btn-solana-pill ${
                  selectedCategory === category ? 'active-filter' : ''
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <p className="small text-solana-muted mb-4">
          Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} products
        </p>

        <Row xs={1} md={2} lg={3} className="g-4">
          {filteredProducts.map((product) => (
            <Col key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ShopPage;
