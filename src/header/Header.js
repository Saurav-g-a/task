import React, { useEffect, useState } from 'react';
import '../App.css';
import Container from 'react-bootstrap/Container';
import { Nav, Navbar } from 'react-bootstrap';
import { IoIosArrowDown } from "react-icons/io";
import { MdPhoneInTalk } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";
import { Button } from 'react-bootstrap';
import { MdArrowUpward } from "react-icons/md";
import logo from '../assets/image/mp2-logo-white.svg';

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Navbar 
      expand="lg" 
      className={`NavBar ${scrolled ? "scrolled" : ""}`}
      fixed="top"
    >
      <Container className='justify-content-around'>
        <Navbar.Brand href="#home">
          <img src={logo} alt="logo"/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className=" d-flex justify-content-around w-100">
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Home <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Pages <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Jobs <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Services <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Portfolio <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home">Blog <IoIosArrowDown /></Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home"> 
              <MdPhoneInTalk className='navIcon' /> +0(123)456-789
            </Nav.Link>
            <Nav.Link className='align-self-center nav-link-custom' href="#home"> 
              <CiSearch className='navIcon' /> Search
            </Nav.Link>
            <div className='align-self-center position-relative nav-link-custom'>
              <div className='CartText'>
                <p className=''>0</p>
              </div>
              <FiShoppingBag className='cartIcons' />
            </div>
            <Button variant="primary" className='align-self-center py-3 ms-3'>
              Book Consult <MdArrowUpward className='iconss'/>
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
