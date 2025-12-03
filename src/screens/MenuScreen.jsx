import React from 'react'
import { Link } from 'react-router-dom' 
import { Container, Row, Col, Card } from 'react-bootstrap'
import Rating from '../components/Rating'
import products from '../products'

function MenuScreen() {

  const normalizeImage = (imgPath) => {
    if (!imgPath) return imgPath
    return imgPath.replace(/^\/images\//, '/image/')
  }

  return (
    <Container className="my-5">
      <h1 className="mb-4 text-dark">Our Collection</h1>
      <Row>
        {products.map((product) => (
          <Col key={product._id || product.id} lg={4} md={6} sm={12} className="mb-4">
            <Link 
              to={`/product/${product._id || product.id}`} 
              className="text-decoration-none"
            >
              <Card className="h-100 shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src={normalizeImage(product.image)}
                  alt={product.name}
                  style={{ height: '300px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title className="text-dark fw-bold">{product.name}</Card.Title>
                  <div className="mb-2">
                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                  </div>
                  <div className="text-primary fw-bold fs-5">${product.price.toFixed(2)}</div>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default MenuScreen