import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './NavBar.css'
import Button from 'react-bootstrap/Button';

function NavBar() {
  return (
    <Navbar expand="lg" className="py-2">
      <Container>
        <img src={'https://plus.unsplash.com/premium_photo-1677269465630-4f34f8c63a1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmVhY3QlMjBsb2dvfGVufDB8fDB8fHww'} 
        alt='logo'>
        </img>
        <Navbar.Brand href="#home">LOGO</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#Skills">Skills</Nav.Link>
            <Nav.Link href="#Projects">projects</Nav.Link>
          </Nav>
          <span className='logo-icon'>
            <a href='#'><img src={'https://th.bing.com/th/id/OIP.1R2nLh9Gdbpa75yVbtTFYgHaHY?w=181&h=180&c=7&r=0&o=7&pid=1.7&rm=3'} alt='linkedin'></img></a>
            <a href='#'><img src={'https://th.bing.com/th/id/OIP.zaiIl16zqTKDuhYIxeop0wHaHa?w=211&h=211&c=7&r=0&o=7&pid=1.7&rm=3'} alt='facebook'></img></a>
            <a href='#'><img src={'https://th.bing.com/th/id/OIP.0Z65YOXqQ9z8-1C4C4DAqwHaHa?w=163&h=180&c=7&r=0&o=7&pid=1.7&rm=3'} alt='instgram'></img></a>
          </span>
          <Button onClick={()=> console.log('pressed')} 
          variant="outline-secondary">let's connect</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default NavBar;