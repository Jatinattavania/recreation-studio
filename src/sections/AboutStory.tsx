import logo from '../assets/logo.jpg';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import headingStyles from '../components/SectionHeading.module.css';
import { aboutParagraphs, aboutTags, aboutValues } from '../data/about';
import styles from './AboutStory.module.css';

export function AboutStory() {
  return (
    <section id="about" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <Reveal className={styles.visual}>
            <div className={styles.imgWrap}>
              <div className={styles.rGiant}>
                <img src={logo} alt="ReCreation Studio" />
              </div>
            </div>
            {aboutTags.map((tag) => (
              <div key={tag.label} className={styles.tagFloat}>
                <div className={styles.tagNum}>{tag.num}</div>
                <div className={styles.tagLabel}>{tag.label}</div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={2} className={styles.text}>
            <div className={headingStyles.eyebrow}>Our Story</div>
            <h2 className={headingStyles.title}>
              We built this agency
              <br />
              to fix what was broken
            </h2>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className={styles.values}>
              {aboutValues.map((value) => (
                <div key={value.name} className={styles.value}>
                  <div className={styles.valueIcon}>{value.icon}</div>
                  <div className={styles.valueName}>{value.name}</div>
                  <div className={styles.valueDesc}>{value.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
