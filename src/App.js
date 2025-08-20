import './App.css';
import Header from './header/Header';
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { BsCheck2 } from "react-icons/bs";

import { MdArrowUpward } from "react-icons/md";
import { FaHandsHoldingCircle, FaPeopleLine } from "react-icons/fa6";
import { TbSettingsAutomation } from "react-icons/tb";
import Carousel from 'react-bootstrap/Carousel';


import image from './assets/image/info-about-img.webp'
import Banner1 from './assets/image/slider03-slide-01.jpg'
import Banner2 from './assets/image/slider03-slide-02.jpg'
import Banner3 from './assets/image/slider03-slide-01.jpg'
import text from './assets/image/textImage.png'
import backgeoundImage from './assets/image/service-img-08-820x800.jpg'
import backgeoundImage1 from './assets/image/Screenshot 2025-08-21 035217.png'
import about from './assets/image/Screenshot 2025-08-21 044645.png'
import Footer from './footer/Footer';
function App() {

  const cardData = [
  { id: "01", title: "Operational Management", icon: <FaHandsHoldingCircle /> },
  { id: "02", title: "Financial Management", icon: <FaHandsHoldingCircle /> },
  { id: "03", title: `Financial Management`, icon: <FaHandsHoldingCircle /> },
  { id: "04", title: "Financial Management", icon: <FaHandsHoldingCircle /> },
];
  return (
    <div className="App">
      <Header />
      <section className='banner'>
        <Carousel>
          <Carousel.Item>
            <div className="overlay">
              <img
                className="d-block w-100"
                src={Banner1}
                alt="First slide"
              />
              <Carousel.Caption>

                <img
                  className=" w-75"
                  src={text}
                  alt="First slide"
                />
                <h3>Leadership Inovation</h3>
                <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. <br /> Sections 1.10.32 and 1.10.33 </p>
                <Button variant="light" className='buttonBanner' size="lg">Free Consultation <MdArrowUpward className='iconss' /> </Button>
                <Button variant="link" className='buttonBanner1' size="lg">Discover More <MdArrowUpward className='iconss' /> </Button>
              </Carousel.Caption>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="overlay">
              <img
                className="d-block w-100"
                src={Banner2}
                alt="First slide"
              />
              <Carousel.Caption>

                <img
                  className=" w-75"
                  src={text}
                  alt="First slide"
                />
                <h3>Leadership Inovation</h3>
                <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. <br /> Sections 1.10.32 and 1.10.33 </p>
                <Button variant="light" className='buttonBanner' size="lg">Free Consultation <MdArrowUpward className='iconss' /> </Button>
                <Button variant="link" className='buttonBanner1' size="lg">Discover More <MdArrowUpward className='iconss' /> </Button>
              </Carousel.Caption>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="overlay">
              <img
                className="d-block w-100"
                src={Banner3}
                alt="First slide"
              />
              <Carousel.Caption>

                <img
                  className=" w-75"
                  src={text}
                  alt="First slide"
                />
                <h3>Leadership Inovation</h3>
                <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. <br /> Sections 1.10.32 and 1.10.33 </p>
                <Button variant="light" className='buttonBanner' size="lg">Free Consultation <MdArrowUpward className='iconss' /> </Button>
                <Button variant="link" className='buttonBanner1' size="lg">Discover More <MdArrowUpward className='iconss' /> </Button>
              </Carousel.Caption>
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      <section className=" text-center p-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-start">
              <h3 className='smallTitle'> Who are we </h3>
              <h2 className="title">
                Innovative <span className='text-primary'> Solutions </span> for
                Your HR Needs</h2>
              <p className="mt-3 text-muted">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
              </p>
              <ul className="list-unstyled listStyle">
                <li><BsCheck2 className='icons' />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </li>
                <li><BsCheck2 className='icons' />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </li>
                <li><BsCheck2 className='icons' />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </li>
              </ul>
              <Button variant="primary" className='buttonDesign' size="lg">Get Consult <MdArrowUpward className='iconss' /> </Button>
              <Button variant="link" className='buttonDesign1' size="lg">Discover More <MdArrowUpward className='iconss' /> </Button>
            </Col>
            <Col md={6}>
              <img
                src={about}
                alt="Hero"
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5">
      <Container fluid>
        <Row>
          {cardData.map((card, index) => (
            <Col md={3} key={index} className='mb-3'>
              <Card className="cardBackground rounded-3 text-center">
                <Card.Body>
                  <p className="cardSubtitle">{card.id} Management</p>
                  <h3 className="cardTitle">{card.title}</h3>
                  <div className="cardIcons ">{card.icon}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

      <section className='py-5'>
        <Container  >
          <div className='text-center'>
            <h3 className='smallTitle'>  Why choose us? </h3>
            <h2 className="title">

              We choose a human resources?</h2>
          </div>

          <Row>
            <Col md={4}>
              <div className='corporate'>
                <div className='iconsColor'>
                  <FaPeopleLine />
                </div>
                <h4>Corporate Programs</h4>
                <p>Insights by consulting an expert Knowledge Advisor through call, email or chat.</p>
              </div>

              <div className='corporate'>
                <div className='iconsColor'>
                  <FaPeopleLine />
                </div>
                <h4>Corporate Programs</h4>
                <p>Insights by consulting an expert Knowledge Advisor through call, email or chat.</p>
              </div>
            </Col>
            <Col md={4} className='position-relative'>
              <img src={image} className='imageCorporate' alt='image' />
            </Col>
            <Col md={4}>
              <div className='corporate1'>
                <div className='iconsColor ms-auto'>
                  <FaPeopleLine />
                </div>
                <h4>Corporate Programs</h4>
                <p>Insights by consulting an expert Knowledge Advisor through call, email or chat.</p>
              </div>

              <div className='corporate1'>
                <div className='iconsColor ms-auto'>
                  <FaPeopleLine />
                </div>
                <h4>Corporate Programs</h4>
                <p>Insights by consulting an expert Knowledge Advisor through call, email or chat.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className='py-5'>
        <Container  >
          <div className='ourService'>
            <Row>
              <Col md={5}>
                <div className='text-start'>
                  <h3 className='smallTitle'> Service Areas </h3>
                  <h2 className="title text-white">
                    Our <span className='text-primary'> Specialized </span> <br /> Industries </h2>
                </div></Col>
              <Col md={3}>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Administration</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Administration</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Administration</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
              </Col>
              <Col md={4}>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Engineering & Construction</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Engineering & Construction</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
                <div className='ServiceSetion'>
                  <div className='Serviceicon'>
                    <TbSettingsAutomation />
                  </div>
                  <div className='ServiceText'>
                    <h4>Engineering & Construction</h4>
                    <p>(02 Open Position)</p>
                  </div>
                </div>
              </Col>
            </Row>
          </div>


        </Container>
      </section>

      <section className='py-5 position-relative'>
        <Container fluid >
          <Row>
            <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
            </Row>
             <Row className='mt-4'>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
             <Col md={3}>
            <img src={backgeoundImage} className='w-100 rounded-2' alt='subsrive'/>
            </Col>
          </Row>
        </Container>
        <div className='project'>
           <h3><span>0</span>K</h3>
           <p>Successfully finished projects <br/>
with creativity.</p>
        </div>
      </section>

      <section className='py-5'>
        <Container className=" my-5">
  <Row className=" align-items-center">
    
    
    <Col md={6}>
     <div className='text-start'>
            <h3 className='smallTitle'>  Process </h3>
            <h2 className="title">
                Innovative <span className='text-primary'> Solutions </span> for
                Your HR Needs</h2>
          </div>
      <img src={backgeoundImage1} className="img-fluid mt-4" alt="Professionals" />
    </Col>

    <Col md={6}>
      <div className="timeline">
        <div className="timeline-step">
          <div className="icon">
            <FaHandsHoldingCircle/>
          </div>
            <div className='text-start'>
            <h5 className="fw-bold"><span className='fw-bold text-primary'>01.</span> Identifying the Needs</h5>
            <p className="text-muted">Hear from industry leading HR professionals and solution providers in different Needs</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="icon">
           <FaHandsHoldingCircle/>
          </div>
           <div className='text-start'>
             <h5 className="fw-bold"><span className='fw-bold text-primary'>02.</span> Preparing a Job Description</h5>
            <p className="text-muted">Access to all of your candidate responses and benchmark against global aggregate</p>
          </div>
        </div>

      
        <div className="timeline-step">
          <div className="icon">
            <FaHandsHoldingCircle/>
          </div>
          <div className='text-start'>
            <h5 className="fw-bold"><span className='fw-bold text-primary'>03.</span> Find a Talented Candidate</h5>
            <p className="text-muted">Companies are backing up their strategic decisions with informed and insightful research</p>
          </div>
        </div>

       
        <div className="timeline-step">
          <div className="icon">
           <FaHandsHoldingCircle/>
          </div>
            <div className='text-start'>
             <h5 className="fw-bold"><span className='fw-bold text-primary'>04.</span> Screening and Shortlisting</h5>
            <p className="text-muted">Filter, screen and shortlist your best-matched candidates efficiently</p>
          </div>
        </div>
      </div>
    </Col>
    
  </Row>
</Container>

      </section>

      <section className='py-5 colorContainer'>
        <Container className=" my-5 ">
            <h3 className='smallTitle'> Who are we </h3>
              <h2 className="title mb-4">
                Innovative <span className='text-primary'> Solutions </span> for
                Your HR Needs</h2>
  <Row className=" g-4">

    <Col md={4}>
      <div className="card h-100 shadow-sm border-0 rounded-3">
        <div className="card-body p-2">
          <div className='plan'>

          <h5 className="fw-bold">Basic Plan</h5>
          <p className="text-muted">Member pricing training courses with best-value membership packages</p>
          <hr/>
          <h2 className="text-primary fw-bold">$247 <small className="fs-6 fw-normal text-muted">/monthly</small></h2>
          </div>
          <ul className="list-unstyled mt-3 mb-4">
            <li>✔ Quickly aggregate B2B users</li>
            <li>✔ Legal support for conflicts</li>
            <li>✔ On-site training and workshops</li>
            <li>✔ Staffing and Hiring Planning</li>
            <li>✔ Employee Handbook Builder</li>
          </ul>
          <a href="#" className="btn btn-outline-primary w-75 mx-auto">Purchase Now</a>
        </div>
      </div>
    </Col>

    <Col md={4}>
      <div className="card h-100 shadow-lg border-0 rounded-3  text-white">
        <div className="card-body p-2">
          <div className='bg-dark p-3' >
          <span className="badge bg-warning text-dark mb-2">Popular</span>
          <h5 className="fw-bold">Premium Plan</h5>
          <p className="text-light">Member pricing training courses with best-value membership packages</p>
          <hr className="border-light"/>
          <h2 className="text-white fw-bold">$341 <small className="fs-6 fw-normal text-light">/monthly</small></h2>
          </div>
          <ul className="list-unstyled mt-3 mb-4">
            <li>✔ Quickly aggregate B2B users</li>
            <li>✔ Legal support for conflicts</li>
            <li>✔ On-site training and workshops</li>
            <li>✔ Staffing and Hiring Planning</li>
            <li>✔ Employee Handbook Builder</li>
          </ul>
          <a href="#" className="btn btn-primary w-75 mx-auto">Purchase Now</a>
        </div>
      </div>
    </Col>

    <Col md={4} >
      <div className="card h-100 shadow-sm border-0 rounded-3">
        <div className="card-body p-2">
            <div className='plan'>
          <h5 className="fw-bold">Standard Plan</h5>
          <p className="text-muted">Member pricing training courses with best-value membership packages</p>
          <hr/>
          <h2 className="text-primary fw-bold">$299 <small className="fs-6 fw-normal text-muted">/monthly</small></h2>
            </div>
          <ul className="list-unstyled mt-3 mb-4">
            <li>✔ Quickly aggregate B2B users</li>
            <li>✔ Legal support for conflicts</li>
            <li>✔ On-site training and workshops</li>
            <li>✔ Staffing and Hiring Planning</li>
            <li>✔ Employee Handbook Builder</li>
          </ul>
          <a href="#" className="btn btn-outline-primary w-75 mx-auto">Purchase Now</a>
        </div>
      </div>
    </Col>

  </Row>
</Container>

      </section>

      <section className="py-5">
  <Container>
    <div className='text-center mb-4'>
        <h3 className='smallTitle'>Latest Blogs  </h3>
              <h2 className="title mb-4">
Our Latest  <span className='text-primary'> Articles & Resources </span> </h2>
    </div>
    <Row className=" g-4">
      <Col md={7}>
        <div className="card border-0 shadow-sm h-100">
          <img src={backgeoundImage1} className="card-img-top rounded w-75" alt="Featured"/>
          <div className="card-body text-start">
            <span className="badge bg-primary">LEADERSHIP</span>
            <h4 className="card-title mt-2 fw-bold">Guide to HR adviser and Clients lessening</h4>
            <p className="card-text text-muted">
              HR blogs serve as a valuable resource to enhance your HR skills and knowledge by offering practical tips,…
            </p>
          </div>
        </div>
      </Col>

      <Col md={5} className="">
     
        <div className="d-flex mb-3">
          <img src={backgeoundImage} className="rounded me-3 Consultation" alt="Consultation"/>
          <div className='align-self-center text-start'>
            <span className="badge bg-info text-uppercase">Consultation</span>
            <h6 className="fw-bold mt-2">Why Should Business Payroll Outsourcing?</h6>
          </div>
        </div>
        <hr/>
        <div className="d-flex mb-3">
          <img src={backgeoundImage} className="rounded me-3 Consultation " alt="Business"/>
           <div className='align-self-center text-start'>
            <span className="badge bg-primary text-uppercase">Business</span>
            <h6 className="fw-bold mt-2">Demystified Strategies For Effective Campaigns</h6>
          </div>
        </div>
        <hr/>
         <div className="d-flex mb-3">
          <img src={backgeoundImage} className="rounded me-3 Consultation" alt="Consultation"/>
          <div className='align-self-center text-start'>
            <span className="badge bg-info text-uppercase">Consultation</span>
            <h6 className="fw-bold mt-2">Why Should Business Payroll Outsourcing?</h6>
          </div>
        </div>
        <hr/>
        <div className="d-flex">
          <img src={backgeoundImage} className="rounded me-3 Consultation" alt="Adviser"/>
           <div className='align-self-center text-start'>
            <span className="badge bg-secondary text-uppercase">Adviser</span>
            <h6 className="fw-bold mt-2">Retaining Good Employees & Motivated</h6>
          </div>
        </div>
      </Col>
    </Row>
  </Container>
</section>

<Footer/>
    </div>
  );
}

export default App;
