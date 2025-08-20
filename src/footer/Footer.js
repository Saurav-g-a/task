import React from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import { MdArrowUpward } from 'react-icons/md'

function Footer() {
  return (
    <div>
      <div className='footer'>
        <Container>
  <div class="row g-4">
    
    <div class="col-md-6">
      <div class="card  text-center h-100  text-white  rounded-4 colorFooter">
        <h4 class="fw-bold">Subscribe Our Newsletter</h4>
        <p class="text-light">Subscribe to receive news & updates in your inbox.</p>
        
        <div class="d-flex inputDesign mt-3">
          <input type="email" class="form-control w-50 rounded-start-3 border-0" placeholder="Enter Your Email Address"/>
          <Button class="btn btn-primary px-4  rounded-end-3 fw-bold ms-auto">
            SUBSCRIBE <MdArrowUpward className='iconss' />
          </Button>
        </div>
      </div>
    </div>
    
    <div class="col-md-6">
      <div class="card  text-center h-100 text-white  rounded-4 colorFooter">
        <h4 class="fw-bold">Download Our App</h4>
        <p class="text-light">Employers to post jobs and review candidate applications.</p>
        
        <div class="d-flex justify-content-center gap-3 mt-3">
          <Button class="btn btn-primary btn-lg  px-4 rounded-3">Google Play <MdArrowUpward className='iconss' /></Button>
          <Button class="btn btn-outline-light btn-lg px-4 rounded-3">App Store <MdArrowUpward className='iconss' /></Button>
        </div>
      </div>
    </div>
    
  </div>

        </Container>

        <Container>
    <Row className='mt-5'>
      <Col md={3} className=" mb-4 text-start">
        <h6 className="fw-bold text-light">Company</h6>
        <ul className="list-unstyled mt-3">
          <li><a href="#" className="text-decoration-none text-light">About Us</a></li>
          <li><a href="#" className="text-decoration-none text-light">Browse Jobs</a></li>
          <li><a href="#" className="text-decoration-none text-light">Contact Us</a></li>
          <li><a href="#" className="text-decoration-none text-light">Candidate Dashboard</a></li>
        </ul>
      </Col>

      <Col md={3} className=" mb-4 text-start">
        <h6 className="fw-bold text-light">Resources</h6>
        <ul className="list-unstyled mt-3">
          <li><a href="#" className="text-decoration-none text-light">Blog</a></li>
          <li><a href="#" className="text-decoration-none text-light">Post A Job</a></li>
          <li><a href="#" className="text-decoration-none text-light">Candidates</a></li>
          <li><a href="#" className="text-decoration-none text-light">Privacy Policy</a></li>
        </ul>
      </Col>

      <Col md={3}  className="text-start mb-4">
        <h6 className="fw-bold text-light">Products</h6>
        <ul className="list-unstyled mt-3">
          <li><a href="#" className="text-decoration-none text-light">Find jobs</a></li>
          <li><a href="#" className="text-decoration-none text-light">Find companies</a></li>
          <li><a href="#" className="text-decoration-none text-light">I’m Company</a></li>
        </ul>
      </Col>

       <Col md={3}  className="text-start mb-4">
        <h6 className="fw-bold text-light">Contact</h6>
        <p className="mt-3 mb-1 text-light">noreply@pbminfotech.com</p>
        <p className="mb-1 text-light">+44 (0) 161808123</p>
        <p className="mb-3 text-light">Chicago HQ Estica Cop. Macomb, MI 48042</p>
        <div className="d-flex gap-3">
          <a href="#" className="text-light"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-light"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="text-light"><i className="bi bi-linkedin"></i></a>
          <a href="#" className="text-light"><i className="bi bi-instagram"></i></a>
        </div>
      </Col>
    </Row>

    <hr className="border-secondary" />

    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
      <div className="mb-2 mb-md-0">
        <a href="#" className="text-decoration-none text-light me-3">Privacy</a>
        <a href="#" className="text-decoration-none text-light">Terms & Condition</a>
      </div>
      <p className="mb-0 small">Copyright © 2024 Xhyre. All Rights Reserved.</p>
    </div>
  </Container>
      </div>
    </div>
  )
}

export default Footer
