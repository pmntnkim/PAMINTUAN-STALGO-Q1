import React from 'react'
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap'


function Header() {
  return (
    <Navbar expand="lg" bg='dark' variant='dark' collapseOnSelect>
      <Container>
        
        <Navbar.Brand href="/">
          <strong>INDU</strong>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
          
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}


export default Header