import { Badge, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * Reusable storefront product card linking directly to the product's detail page.
 */
function ProductCard({ product }) {
  return (
    <Card className="solana-card h-100">
      <Link to={`/product/${product.id}`} className="solana-card-img-wrap d-block">
        <Card.Img variant="top" src={product.image} alt={product.name} />
      </Link>

      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
          <Badge bg="" className="solana-badge">
            {product.category}
          </Badge>
          <span className="solana-price fs-5">₱{product.price.toLocaleString()}</span>
        </div>

        <Card.Title as="h3" className="h5 font-display mb-2">
          <Link
            to={`/product/${product.id}`}
            className="text-decoration-none text-reset"
          >
            {product.name}
          </Link>
        </Card.Title>

        <Card.Text className="text-solana-muted small flex-grow-1 mb-3">
          {product.tagline}
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
          <span className="small text-solana-muted">{product.unit}</span>
          <Button
            as={Link}
            to={`/product/${product.id}`}
            className="btn-solana-outline btn-sm px-3 py-1"
          >
            View Product
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
