import { getImageUrl } from "../../utils";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I&apos;m Harsh</h1>
        <p className={styles.description}>
          Seeking an opportunity to work for an organization that values
          professional development and provides a platform to enhance skills and
          knowledge. Committed to achieving both organizational and personal
          goals, I thrive in dynamic environments and actively contribute to the
          success of the team.
        </p>
        <div className={styles.socialIcons}>
          <a
            href="https://github.com/harshsample"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={getImageUrl("socials/github.png")}
              alt="GitHub"
              className={styles.socialIcon}
            />
          </a>
          <a
            href="https://www.linkedin.com/in/harsh-rana-57528a267/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={getImageUrl("socials/linkedin.png")}
              alt="LinkedIn"
              className={styles.socialIcon}
            />
          </a>
          <a
            href="https://x.com/ranaharsh020"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={getImageUrl("socials/twitter.png")}
              alt="X"
              className={styles.socialIcon}
            />
          </a>
        </div>
        <div className={styles.btnGroup}>
          <a href="mailto:ranaharsh020@gmail.com" className={styles.contactBtn}>
            Contact me
          </a>
          <a
            href="https://drive.google.com/file/d/1oetHD-L2tyAKZGGi0Y84dIuFZyxoc6QW/view?usp=sharing"
            className={styles.contactBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            My Resume
          </a>
        </div>
      </div>
      <img
        src={getImageUrl("hero/Hero.svg")}
        alt="it's me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur}></div>
      <div className={styles.bottomBlur}></div>
    </section>
  );
};

export default Hero;
