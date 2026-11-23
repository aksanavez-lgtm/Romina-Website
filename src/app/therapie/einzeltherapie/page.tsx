import { FadeIn } from "@/components/fade-in";
import headingStyles from "./competencies-heading.module.css";
import { Competencies } from "./competencies";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import background from "../../../../public/images/einzeltherapie-hero-v1-photo.png";
import room from "../../../../public/images/einzeltherapie-raum.webp";
import sectionStyles from "./benefits.module.css";
import styles from "./hero.module.css";
import { CenteredHeroText } from "./centered-hero-text";

export const metadata = { title: "Einzeltherapie | Mag. Romina Lauzensky", description: "Einzeltherapie bei Mag. Romina Lauzensky in Wien und Mödling. Personzentrierte Begleitung für persönliche Anliegen und belastende Lebensphasen.", alternates: { canonical: "/therapie/einzeltherapie" }, openGraph: { title: "Einzeltherapie | Mag. Romina Lauzensky", description: "Personzentrierte Einzeltherapie in Wien und Mödling.", url: "/therapie/einzeltherapie" } };

export default function TherapyPage() {
  return <><main id="inhalt" tabIndex={-1}>
    <section className={styles.hero} aria-labelledby="einzeltherapie-title">
      <Image src={background} alt="" fill preload sizes="100vw" className={styles.background} />
      <div className={styles.copy}>
        <CenteredHeroText>
        <h1 id="einzeltherapie-title">Einzeltherapie</h1>
        <h2>Raum für dich und das,<br /><em>was dich beschäftigt.</em></h2>
        <p>Als personzentrierte Psychotherapeutin steht für mich die therapeutische Beziehung und das gemeinsame Erleben im Mittelpunkt.</p>
        </CenteredHeroText>
        <span className={styles.button} style={{ visibility: "hidden" }} aria-hidden="true">&nbsp;</span>
      </div>
    </section>
    <section className={`section ${sectionStyles.section}`} aria-labelledby="benefits-title">
      <div className={`container ${sectionStyles.grid}`}>
        <Image src={room} alt="Ordinationsraum für Einzeltherapie" sizes="(max-width: 760px) 100vw, 50vw" className={sectionStyles.photo} />
        <div className="about-copy">
          <p className="eyebrow eyebrow-display">IM MITTELPUNKT</p>
          <h2 id="benefits-title">Was Einzeltherapie <em>bietet.</em></h2>
          <p className={`body-large ${sectionStyles.highlight}`}><em>Je nach Situation begleite ich Sie mit Einfühlungsvermögen, Wertschätzung, Behutsamkeit, Humor und – wenn hilfreich – auch mit Klarheit und Direktheit.</em></p>
          <p>Ich arbeite vorwiegend gesprächstherapeutisch und integriere bei Bedarf kreative Methoden, das Systembrett, Imaginationen und meditative Elemente in den therapeutischen Prozess.</p>
          <p>In der Traumapsychotherapie kann auch das Brainspotting und der Augenfokus zum Einsatz kommen, um die Erfahrungen besser zu verarbeiten.</p>
        </div>
      </div>
    </section>
    <section className={`section ${headingStyles.section}`} aria-labelledby="competencies-title">
      <div className={`container ${headingStyles.grid}`}>
        <div className={`eyebrow eyebrow-display ${headingStyles.label}`}><FadeIn rise>MEINE<br />KOMPETENZ-<br />BEREICHE</FadeIn></div>
        <FadeIn>
          <h2 id="competencies-title" className={headingStyles.title}>Schwerpunkte in<br />der <em>Einzeltherapie</em></h2>
          <p className={headingStyles.statement}>Nicht alles, was uns prägt, muss uns für immer bestimmen. Veränderung<br />beginnt dort, wo wir den Mut finden, uns selbst zu begegnen.</p>
        </FadeIn>
      </div>
      <a className={headingStyles.artwork} href="/kontakt" aria-label="Zur Kontaktseite">
        <span className={headingStyles.graphic}>
          <span className={headingStyles.brain}><Image src="/images/gehirn-herz-transparent.svg" alt="" width={280} height={280} unoptimized /></span>
          <span className={headingStyles.arrow}><Image src="/images/kontakt-gehirn.png" alt="" width={1672} height={941} /></span>
        </span>
      </a>
    </section>
    <Competencies />
  </main><SiteFooter /></>;
}
