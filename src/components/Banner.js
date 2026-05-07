import { Container, Row, Col } from "react-bootstrap";
import "./Banner.css";
import { ArrowRightCircle } from 'react-bootstrap-icons';
import MYCV from '../assets/My_CV.pdf';
import { useState } from "react";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(0);
  const [text , setText] =useState('');
  const[delta,setDelta] =useState(300-Math.random()*100);
  const[index, setIndex] =useState(1);
  const toRotate =["web Developer" ,"Web Designer" ,"UI/UX Designer"];
  const period =2000;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href=MYCV;
    link.download='MY_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">

          <Col xs={12} md={6} xl={7}>
            <span className="tagline">
              Welcome to my portfolio
            </span>

            <h1>
              Hi I am Manar{" "}
              <span className="wrap">Web Developer</span>
            </h1>

            <p>
         Creative Web Developer focused on building elegant websites with responsive design.
            </p>

  <button onClick={handleDownload}>
                      Domnload CV <ArrowRightCircle size={25}/>
                </button>
        </Col>
        </Row>
      </Container>
    </section>
  );
};
