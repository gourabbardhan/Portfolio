import ProjectCard from "../components/projectcard/ProjectCard"

const Project = () => {
  return (
    <>
    <section className="projects">
      <div className="container">
        <h2 data-aos="zoom-in" data-aos-duration="1000">projects</h2>
        <div className="pro-wraps">
          <h3>A selection of web projects showcasing clean UI and practical functionality.</h3>
          <ProjectCard/>
        </div>
      </div>
    </section>
      
    </>
  )
}

export default Project
