import { Container, Nav, Navbar, Row, Col } from 'react-bootstrap';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { STORE_INFO } from '../data/storeData';

/**
 * Shared application shell with consistent header navigation and footer across all routes.
 */
function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="lg" sticky="top" className="solana-navbar py-3">
        <Container>
          <Navbar.Brand as={Link} to="/" className="solana-brand">
            <span className="solana-brand-mark" aria-hidden="true">
              S
            </span>
            <span>{STORE_INFO.brandName}</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-store-navbar" />
          <Navbar.Collapse id="main-store-navbar">
            <Nav className="ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
              <Nav.Link as={NavLink} to="/" end className="solana-nav-link">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/shop" className="solana-nav-link">
                Shop
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about" className="solana-nav-link">
                About
              </Nav.Link>
              <Nav.Link as={NavLink} to="/contact" className="solana-nav-link">
                Contact Us
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="solana-footer py-5 mt-5">
        <Container>
          <Row className="gy-4 align-items-start">
            <Col md={5}>
              <h5 className="font-display text-white mb-2">{STORE_INFO.brandName}</h5>
              <p className="small mb-2 opacity-75">{STORE_INFO.tagline}</p>
              <p className="small mb-0 opacity-75">{STORE_INFO.address}</p>
            </Col>

            <Col sm={6} md={3}>
              <h6 className="text-uppercase small fw-bold mb-3 opacity-75">Navigation</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/shop">Shop</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </Col>

            <Col sm={6} md={4}>
              <h6 className="text-uppercase small fw-bold mb-3 opacity-75">Store Hours &amp; Support</h6>
              <p className="small mb-1 opacity-75">{STORE_INFO.hours}</p>
              <p className="small mb-1 opacity-75">Email: {STORE_INFO.email}</p>
              <p className="small mb-0 opacity-75">Phone: {STORE_INFO.phone}</p>
            </Col>
          </Row>

          <hr className="my-4 border-light opacity-25" />
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small opacity-75">
            <span>&copy; {new Date().getFullYear()} {STORE_INFO.brandName}. All rights reserved.</span>
            <span>Crafted with React, Vite, React-Bootstrap &amp; React Router</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}

export default Layout;
