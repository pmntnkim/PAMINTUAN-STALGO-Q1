import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Row, Col, Image, ListGroup, Card, Button } from 'react-bootstrap'
import Rating from '../components/Rating'
import products from '../products'

function ProductScreen() {
  const { id } = useParams()
  const product = products.find((p) => p._id === id)

  const normalizeImage = (imgPath) => {
    return imgPath ? imgPath.replace('/images/', '/image/') : null
  }

  if (!product) {
    return (
      <>
        <Link className='btn btn-light my-3' to='/menu'>
          Go Back
        </Link>
        <h1>Product Not Found (ID: {id})</h1>
      </>
    )
  }

  return (
    <>
      <Link className='btn btn-light my-3' to='/menu'>
        Go Back
      </Link>
      <Row>
        {/* Column 1: Image, Name, Rating, Price (6 columns) */}
        <Col md={6}>
          <Image src={normalizeImage(product.image)} alt={product.name} fluid />
        </Col>

        {/* Column 2: Product Info (Description, Reviews, Price) (3 columns) */}
        <Col md={3}>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h3>{product.name}</h3>
            </ListGroup.Item>

            <ListGroup.Item>
              <Rating
                value={product.rating}
                text={`${product.numReviews} reviews`}
              />
            </ListGroup.Item>

            <ListGroup.Item>
              {/* Bolding removed here */}
              Price: ${product.price.toFixed(2)} 
            </ListGroup.Item>

            <ListGroup.Item>
              Description: {product.description}
            </ListGroup.Item>
          </ListGroup>
        </Col>

        {/* Column 3: Buy Box (Status & Add to Cart) (3 columns) */}
        <Col md={3}>
          <Card>
            <ListGroup variant='flush'>
              <ListGroup.Item>
                <Row>
                  <Col>Status:</Col>
                  <Col>
                    {/* Bolding removed here */}
                    {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                  </Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item className='d-grid'>
                <Button
                  variant='dark'
                  disabled={product.countInStock === 0}
                >
                  Add to Cart
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default ProductScreen