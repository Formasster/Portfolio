import { Container, Row, Button, Col } from "react-bootstrap";

function Hero() {
  return (
    <section style={{backgroundColor: 'var(--beige)', color: 'var(--marron)'}} className="py-5">
    <Container fluid className="hero-section">
      <h1>Bienvenido a Mi Portafolio</h1>
      <Row className="align-items-center">
        <Col md={6} className="text-center text-md start mb-4 mb-md-0">
          <h1>Hola, soy Alesia</h1>
          <h2>en GitHub - Leka Formasster</h2>
          <p>Soy Programadora FullStack Junior de Desarrollo web</p>
          <Button style={{backgroundColor: 'var(--mostaza)', border:'none'}}>
            Contáctame
          </Button>
        </Col>

        <Col md={6} className="text-center">
          <img src="sdf" 
          alt="Foto de perfil" 
          className="img-fluid rounded-circle" 
          style={{border:'5px solid var(--verde)'}}/>
        </Col>
      </Row>
      <p>Explora mis proyectos y habilidades</p>
    </Container>
    </section>
  );
}

export default Hero;
