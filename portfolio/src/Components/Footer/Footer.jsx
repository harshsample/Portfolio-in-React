// src/Footer.js
import styles from "./Footer.module.css";
import { getImageUrl } from "../../utils";

const Footer = () => {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.footerContainer}>
        <section className={`${styles.footerSection} ${styles.about}`}>
          <a className={styles.name} href="/">
            Harsh Rana
          </a>
          <p className={styles.role}>Software Engineer · Backend & Full Stack</p>
          <p className={styles.summary}>
            I build backend APIs and full-stack applications with .NET Core,
            Redis, Elasticsearch, and RabbitMQ. At Casepoint, I contribute to a
            live eDiscovery product and work with LLM technologies including
            LangChain and vLLM.
          </p>
          <ul className={styles.socialLinks} aria-label="Social links">
            <li>
              <a
                href="https://github.com/harshsample"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <img src={getImageUrl("socials/github.png")} alt="" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/harsh-rana-57528a267/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <img src={getImageUrl("socials/linkedin.png")} alt="" />
              </a>
            </li>
            <li>
              <a
                href="https://x.com/ranaharsh020"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <img src={getImageUrl("socials/twitter.png")} alt="" />
              </a>
            </li>
          </ul>
        </section>
        <nav className={styles.footerSection} aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#achivment">Achievements</a>
            </li>
          </ul>
        </nav>
        <section className={styles.footerSection}>
          <h3>Contact</h3>
          <p className={styles.contactIntro}>
            Have a project or opportunity in mind? I’d be happy to connect.
          </p>
          <a className={styles.contactLink} href="mailto:ranaharsh020@gmail.com">
            ranaharsh020@gmail.com
          </a>
          <a className={styles.contactLink} href="tel:+918320438996">
            +91 83204 38996
          </a>
        </section>
      </div>
      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} Harsh Rana. All rights reserved.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
};

export default Footer;
