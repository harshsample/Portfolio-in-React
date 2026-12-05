import experience from "../../Data/Experience.json";
import ExperienceCard from "./ExperienceCard";
import styles from "./Experience.module.css";
const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Experience 💼</h2>
      <div className={styles.experience}>
        {experience.map((exp) => {
          return <ExperienceCard key={`${exp.company}-${exp.title}`} {...exp} />;
        })}
      </div>
    </section>
  );
};

export default Experience;
