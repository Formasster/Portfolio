import { Card, Button } from 'react-bootstrap';

function ProjectCard({image, title, description, link}){
  return(
    <Card className='h-100 shadow my-5' style={{backgroundColor:'var(--mostaza)', color: 'var(--marron)'}}>
      {image && <Card.Img variant="top" src={image} alt={title} />}
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Button href={link}
          target='_blanc'
          style={{backgroundColor:'var(--verde)', border:'none'}}
        >
          Ver proyecto
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;