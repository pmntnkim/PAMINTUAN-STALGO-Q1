import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'


function HomeScreen() {
  return (
    <>
      {/* Hero Section */}
      <div style={{ backgroundColor: '#0d0d0d', padding: '48px 0' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <img
                src="/image/indu.jpg"
                alt="INDU collection"
                className="img-fluid rounded shadow-lg"
                style={{ width: '100%', maxHeight: '520px', objectFit: 'cover' }}
              />
            </Col>
            <Col lg={6} className="ps-lg-5 text-light">
              <h1 className="display-4 fw-bold mb-3">INDU — Everyday Filipino Style</h1>
              <p className="fs-5 mb-4">Stylish, comfortable, and affordable pieces designed for real life. Shop quality basics and trend-driven pieces made to fit any daily hustle.</p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/menu" variant="light" size="lg"><strong>Shop Now</strong></Button>
                <Button variant="outline-light" size="lg" href="https://www.facebook.com/indulifestyle" target="_blank">Visit Facebook</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="my-5">
        {/* About Section */}
        <section className="mb-5">
          <h1 className="mb-4 text-dark">About INDU</h1>
          <p className="lead mb-3">
            INDU is a lifestyle clothing brand made for the everyday Filipino. Located at the Ground Floor of Bartmall Building, Sto. Rosario, Angeles City, we offer stylish, comfortable, and affordable pieces designed for real life.
          </p>
          <p>
            From a small local shop to a growing community, INDU continues to create clothing that feels good, looks good, and fits any daily hustle. Our belief is simple: style should be effortless and expressive.
          </p>
        </section>

        {/* What We Do Section */}
        <section className="mb-5">
          <h2 className="mb-4 text-dark">What We Do</h2>
          <p className="mb-3">We create and curate clothing that blends comfort, quality, and trend-driven style. Perfect for school, work, travel, or a chill day out.</p>
          <ul className="mb-3">
            <li>Everyday essentials & versatile basics</li>
            <li>Affordable fashion for men &amp; women</li>
            <li>Street-inspired & local trend pieces</li>
            <li>Comfort-first designs</li>
            <li>Seasonal drops & curated collections</li>
          </ul>
          <p>Shop in-store or online through our Shopee Official Store, and stay updated on our Facebook page (@indulifestyle).</p>
        </section>

        {/* Our Online Platforms */}
        <section className="mb-4">
          <h2 className="mb-3 text-dark">Our Online Platforms</h2>
          <ul>
            <li><strong>Facebook – INDU Lifestyle:</strong> New arrivals, promos & brand updates</li>
            <li><strong>Shopee – induofficial:</strong> Smooth shopping & nationwide delivery</li>
          </ul>
        </section>

        {/* Mission Section */}
        <section className="mb-5">
          <h2 className="mb-4 text-dark">Our Mission</h2>
          <Card className="bg-light">
            <Card.Body>
              <p className="mb-0">To make fashion accessible, comfortable, and confidently expressive for every Filipino.</p>
            </Card.Body>
          </Card>
        </section>

        {/* Team Section */}
        <section className="mb-5">
          <h2 className="mb-4 text-dark">Our Team</h2>
          <p>Our team is made up of passionate creatives and dedicated staff who share one goal: to deliver quality clothing and a great shopping experience.</p>
          <p>From selecting pieces to serving customers, we work together to make INDU a brand you can trust.</p>
        </section>

        {/* Why Choose INDU Section */}
        <section className="mb-5">
          <h2 className="mb-4 text-dark">Why Choose INDU?</h2>
          <Row>
            <Col md={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5>Locally rooted, globally inspired</h5>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5>Designed for Filipino comfort</h5>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5>Timeless, easy-to-style pieces</h5>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5>Honest pricing & dependable quality</h5>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5>Customer-first service</h5>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>
      </Container>
    </>
  )
}


export default HomeScreen


