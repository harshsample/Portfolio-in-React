import projects from "../../Data/Project.json";
import styles from "./Project.module.css";
import { getImageUrl } from "../../utils";
const Project = () => {
  return (
    <section id="projects" className={styles.container}>
      <h2 className={styles.title}>Projects 📃</h2>
      <div className={styles.content}>
        <ul className={styles.projects}>
          {projects.map((project) => {
            return (
              <li key={project.title} className={styles.projectItem}>
                <img
                  src={getImageUrl(project.imageSrc)}
                  className={styles.projectImage}
                  alt={`${project.title} project preview`}
                />
                <div className={styles.projectDetails}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <h4>
                    <span>Tech stack: </span>
                    {project.techStack}
                  </h4>

                  {project.code && (
                    <a
                      className={styles.CodeLink}
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code (opens in a new tab)`}
                    >
                      Source Code
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Project;
