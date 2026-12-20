import { memo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "../ui/ProjectCard";
import colorSharp2 from "../../assets/img/color-sharp2.webp";
import { projects } from "../../data/projects";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = memo(() => {
  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility partialVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2>
                  <p>
                    With expertise in AI/ML, and computer vision, I have worked on a diverse range
                    of projects, demonstrating my ability to solve real-world problems through
                    innovative and effective solutions.
                  </p>

                  <Row className="g-4">
                    {projects.map((project, index) => (
                      <Col key={project.title} xs={12} lg={6}>
                        <ProjectCard {...project} index={index} isVisible={isVisible} />
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    </section>
  );
});

Projects.displayName = "Projects";
