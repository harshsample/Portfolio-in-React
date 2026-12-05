import PropTypes from "prop-types";
import { getImageUrl } from "../../utils";
import styles from "./ExperienceCard.module.css";
const ExperienceCard = ({
  imageSrc,
  title,
  company,
  duration,
  workAs,
  description,
  technology,
}) => {
  return (
    <article className={styles.container}>
      <img
        src={getImageUrl(imageSrc)}
        className={styles.image}
        alt={`${company} logo`}
      />
      <h3 className={styles.title}>{title}</h3>
      <h4 className={styles.company}>{company}</h4>
      <ul className={styles.ulStyle}>
        <li className={styles.liStyle}>{workAs}</li>
        <li className={styles.liStyle}>{technology}</li>
        <li className={styles.liStyle}>{duration}</li>
        <li className={styles.liStyle}>{description}</li>
      </ul>
    </article>
  );
};

ExperienceCard.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  company: PropTypes.string.isRequired,
  duration: PropTypes.string.isRequired,
  workAs: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  technology: PropTypes.string.isRequired,
};

export default ExperienceCard;
