import ProjectCard from "./ProjectCard";
import imgGestion from '../assets/gestion.avif';
import imgGoForIt from '../assets/goForIt.png';

function Projects(){
  const projects = [
    {
      image: imgGestion,
      title: "Proyecto final de Grado Superior",
      description: "Una aplicación web entera y funcional de Gestión de Docencia",
      link: "https://github.com/Formassster/gestion-docentes"
    }, 

    {
      image: imgGoForIt,
      title: "Juego Go For It!",
      description: "Juego para multiples jugadores, mecánica similar a la de Truth or dare",
      link: "https://github.com/Formassster/go_for_it"
    }, 

    {
      image: imgGestion,
      title: "Proyecto final de Grado Superior",
      description: "Una aplicación web entera y funcional de Gestión de Docencia",
      link: "https://github.com/Formassster/gestion-docentes"
    }

  ];

  return(
      <section className='container py-5'>
          <h2  className='mb-4'>Proyectos</h2>
          <div className='row'>
            {projects.map((project, index) => (
              <div className='col-md-4 mb-4' key={index}>
                <ProjectCard 
                {...project}//más limpio aún, ya que los nombres coinciden
                /*
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  link={project.link}
                */  
                />
              </div>
            ))}
        </div>
      </section>
  );
}

export default Projects;