import { Navbar, Nav, Container } from 'react-bootstrap';

function NavBar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#home">MiPortafolio</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#about">Sobre mí</Nav.Link>
          <Nav.Link href="#projects">Proyectos</Nav.Link>
          <Nav.Link href="#contact">Contacto</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavBar;
// File: src/components/Navbar.jsx