import './Contact.css';
import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import TrackVisibility from 'react-on-screen';
import emailjs from "@emailjs/browser";
export const Contact =()=>{
   const formInitialDetails = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: ''
}
 const [formDetails, setFormDetails] = useState(formInitialDetails);
 const [buttonText, setButtonText] = useState('Send');
 const [status, setStatus] = useState({});
 const onFormUpdate=(category, value)=>{
     setFormDetails({
     ...formDetails,
      [category]: value
     })
 }
 const handleSubmit = (e) => {
  e.preventDefault();

  setButtonText("Sending...");

  setTimeout(() => {
    setStatus({
      success: true,
      message: "Message sent successfully!"
    });

    setButtonText("Send");

    setFormDetails(formInitialDetails);
  }, 1000);
};
 return (
    <section className="contact" id="connect">
        <Container>
            <Row>
                <Col size={12} md={6}>
                <TrackVisibility>
                {({isVisible})=>
                <img className={isVisible ? "animate__animated animate__zoomIn" : ""}
               src={"https://images.pexels.com/photos/4491550/pexels-photo-4491550.jpeg?_gl=1*1dfi8b9*_ga*MjEyOTY3MjY1OS4xNzc2ODA1NDE4*_ga_8JE65Q40S6*czE3NzczNjc4MjEkbzUkZzEkdDE3NzczNjk0OTUkajUxJGwwJGgw"} 
               alt="Contact Us"/>
            }       
                </TrackVisibility>
                </Col>
                <Col size={12} md={6}>
                <TrackVisibility>
                {({isVisible})=>
                <div className={isVisible ?"animate__animated animate__fadeIn":""}>
                    <h2> Get In Touch</h2>
                    <form onSubmit={handleSubmit}>
                        <Row>
                            <Col size={12} sm={6} className="px-1">
                            <input type="text" value={formDetails.firstName}
                            placeholder="First Name" onChange={(e) => onFormUpdate('firstName', e.target.value)}>
                            </input>
                            </Col>
                        <Col size={12} sm={6} className="px-1">
                          <input type="text" value={formDetails.lastName}
                        placeholder="Last Name" onChange={(e)=> onFormUpdate('lastName',e.target.value)}>
                           </input>
                         </Col> 
                         <Col size={12} sm={6} className="px-1">
                              <input type="email" value={formDetails.email} placeholder="Email
                           Address" onChange={(e) => onFormUpdate('email', e.target.value)} />                     
                         </Col> 
                         <Col size={12} sm={6} className="px-1">
                              <input type="tel" value={formDetails.phone} placeholder="Phone
                                   No." onChange={(e) => onFormUpdate('phone', e.target.value)}/>
                       </Col> 
                                   <Col size={12} className="px-1">
                                         <textarea rows="6" value={formDetails.message}
                                    placeholder="Message" onChange={(e) => onFormUpdate('message',
                                         e.target.value)}>
                                             </textarea>  
                                      <button type="submit"><span>{buttonText}</span></button>
                                             </Col>
                              {
status.message &&
<Col>
 <p className={status.success === false ? "danger" :
"success"}>{status.message}</p>
 </Col>
 }                              
                        </Row>
                    </form>
                </div>
                }
                </TrackVisibility>
                </Col>
            </Row>
        </Container>
    </section>
 )
 }
