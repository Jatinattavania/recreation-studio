import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../sections/ContactForm';
import { ContactInfo } from '../sections/ContactInfo';
import styles from '../sections/Contact.module.css';

export function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let&apos;s build something
              <br />
              remarkable together
            </>
          }
          sub="Tell us about your project. We'll respond within 24 hours with an honest assessment and a clear path forward."
          style={{ marginBottom: 56 }}
        />
        <div className={styles.wrap}>
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
