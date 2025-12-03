import React from 'react'
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap'


function Header() {
  return (
    <Navbar expand="lg" bg='dark' variant='dark' collapseOnSelect>
      <Container>
        {/* REVISED: Wrap "INDU" in <strong> for strong bolding */}
        <Navbar.Brand href="/">
          <strong>INDU</strong>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/* <Nav.Link href="/cart"><i className='fas fa-shopping-cart'></i>Cart</Nav.Link> */}
            {/* <Nav.Link href="/user"><i className='fas fa-user'></i>User</Nav.Link> */}
            {/*<Nav.Link href="/menu">Items</Nav.Link>*/}
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}


export default Header