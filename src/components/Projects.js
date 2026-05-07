import React from 'react';
import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import './Projects.css';
import ProjectCard from "./ProjectCard"; 

export const Projects = () => {

  const projectsData = [
    {
      title: "Business Startup",
      description: "Design & Development",
      imgUrl: "https://media.istockphoto.com/id/846489122/photo/responsive-web-design-website-wireframe-sketch-layout-on-computer-screen.jpg?b=1&s=612x612&w=0&k=20&c=gJZzAvtdRCBFaYW44fD5tZKS9mff_DGlS6pS__jrs2s=",
    },
    {
      title: "Business Startup",
      description: "Smart Innovation",
      imgUrl: "https://media.istockphoto.com/id/922649082/photo/responsive-web-design.jpg?b=1&s=612x612&w=0&k=20&c=bqzpYjFWbyr3sJqUj-c4w_4xOD-i9AKxVBzRnSltkSg=",
    },
    {
      title: "Business Startup",
      description: "Graphic Design",
      imgUrl: "https://media.istockphoto.com/id/2169040419/photo/ux-ui-designers-discussing-and-brainstorming-on-wireframes-for-a-website-and-mobile-app.jpg?b=1&s=612x612&w=0&k=20&c=K7Q7EIW7xtRtC_aZpT5EkxgzhY98dSuzPL2PsO39fT8=",
    },
  ];

  return (
    <section className="project" id="Projects">
      <Container>
        <Row>
          <Col size={12}>
            <div className="project-content text-center">
              <h2>Projects</h2>
              <p>Explore my latest work where technology meets elegant design.</p>
              
              <Tab.Container id="projects-tabs" defaultActiveKey="first">
                <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" 
                id="pills-tab">
                  <Nav.Item>
                    <Nav.Link eventKey="first">Tap1</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="second">Tap2</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="third">Tap3</Nav.Link>
                  </Nav.Item>
                </Nav>
                
                <Tab.Content>
                  <Tab.Pane eventKey="first">
               <Row>
                   {projectsData.map((project, index) => (
                       <ProjectCard key={index} {...project} />
                              ))}
                              </Row>
                        </Tab.Pane>
                  <Tab.Pane eventKey="second">
                    <Row>
                   {projectsData.map((project, index) => (
                       <ProjectCard key={index} {...project} />
                              ))}
                              </Row>                 
                               </Tab.Pane>

                  <Tab.Pane eventKey="third">
                          <Row>
                   {projectsData.map((project, index) => (
                       <ProjectCard key={index} {...project} />
                              ))}
                              </Row>                
                                </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
export default Projects;