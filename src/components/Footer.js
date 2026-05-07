import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";

export const Footer=()=>
{
    return(
        <footer className="footer">
            <Container>
                <Row className="align-items-center">
                    <Col size ={12} sm={6}>
                    <img src={'https://plus.unsplash.com/premium_photo-1677269465630-4f34f8c63a1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmVhY3QlMjBsb2dvfGVufDB8fDB8fHww'} 
                      alt='logo'>
                      </img>
                    </Col>
                    <Col size={12} sm={6} className="text-center text-sm-end">
                    <div className="social-icon">
                        <a href='#'><img src={'https://th.bing.com/th/id/OIP.1R2nLh9Gdbpa75yVbtTFYgHaHY?w=181&h=180&c=7&r=0&o=7&pid=1.7&rm=3'} 
                        alt='linkedin'></img></a>
                        <a href='#'><img src={'https://th.bing.com/th/id/OIP.zaiIl16zqTKDuhYIxeop0wHaHa?w=211&h=211&c=7&r=0&o=7&pid=1.7&rm=3'}
                         alt='facebook'></img></a>
                        <a href='#'><img src={'https://th.bing.com/th/id/OIP.0Z65YOXqQ9z8-1C4C4DAqwHaHa?w=163&h=180&c=7&r=0&o=7&pid=1.7&rm=3'} 
                        alt='instgram'></img></a>
                    </div>
                    <p> Copyright 2026.All rights Reserved</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}