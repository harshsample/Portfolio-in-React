import PropTypes from "prop-types";
import { getImageUrl } from "../../utils";
import styles from "./AchivmentCard.module.css";
const AchivmentCard = ({
  imageSrc,
  title,
  description,
  link,
}) => {
  return (
    <article className={styles.container}>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <img
          src={getImageUrl(imageSrc)}
          className={styles.image}
          alt={`Certificate: ${title}`}
        />
      </a>
      <h3 className={styles.title}>{title}</h3>

      <ul className={styles.ulStyle}>
        <li className={styles.liStyle}>{description}</li>
      </ul>
    </article>
  );
};

AchivmentCard.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default AchivmentCard;
