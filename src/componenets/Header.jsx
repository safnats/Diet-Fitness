import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <>
           <Navbar expand="lg" className="bg-success">
      <Container>
        
       <h1 className='text-light ' style={{fontFamily:"cursive"}}> Welcome To Diet & Fitness Tracker</h1>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to={'/mealplan'} className='text-decoration-none text-light ' style={{marginLeft:'100px',fontFamily:"cursive"}}>Meals Plan</Link>
              <Link to={'/exercies'} className='text-decoration-none text-light ' style={{marginLeft:'100px',fontFamily:"cursive"}}>Exercise Plan</Link>
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header
