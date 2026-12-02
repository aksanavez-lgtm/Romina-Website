import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { FadeIn } from "@/components/fade-in";
import { CenteredHeroText } from "../einzeltherapie/centered-hero-text";
import heroPhoto from "../../../../public/images/familientherapie-hero-freigegeben-2026-12-02.png";
import roomPhoto from "../../../../public/images/familientherapie-raum-fuer-jede-stimme.png";
import styles from "./familientherapie.module.css";

export const metadata = {
  title: "Familientherapie | Mag. Romina Lauzensky",
  description: "Familientherapie bei Mag. Romina Lauzensky in Wien und Mödling. Unterschiedliche Sichtweisen verstehen und neue Wege im Miteinander finden.",
  alternates: { canonical: "/therapie/familientherapie" },
  openGraph: { title: "Familientherapie | Mag. Romina Lauzensky", description: "Familientherapie in Wien und Mödling.", url: "/therapie/familientherapie" },
};

export default function FamilientherapiePage() {
  return <>
    <main id="inhalt" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="familientherapie-title">
        <Image src={heroPhoto} alt="Familie im gemeinsamen Gespräch auf dem Sofa" fill preload sizes="100vw" className={styles.background} unoptimized />
        <div className={styles.copy}>
          <CenteredHeroText>
            <h1 id="familientherapie-title">Familientherapie</h1>
            <h2>Wenn sich innerhalb einer Familie etwas verändert, <em>betrifft das meist alle.</em></h2>
          </CenteredHeroText>
        </div>
      </section>

      <section className={styles.newWaysHeading} aria-labelledby="new-ways-title">
        <div className={`container ${styles.newWaysHeadingInner}`}>
          <div className={`eyebrow eyebrow-display ${styles.newWaysLabel}`}><FadeIn rise>GEMEINSAM<br />NEUE WEGE ZU<br />ENTWICKELN</FadeIn></div>
          <h2 id="new-ways-title" className={styles.newWaysTitle}>
            <FadeIn as="span">Gemeinsam neue</FadeIn>
            <FadeIn as="span" delay={250}><em>Wege finden</em></FadeIn>
          </h2>
        </div>
      </section>

      <section className={`section ${styles.newWays}`} aria-label="Familientherapie und gemeinsame Wege">
        <div className={`container ${styles.newWaysGrid}`}>
          <div className={styles.newWaysContent}>
            <FadeIn>
              <p className={styles.newWaysLead}>In der Familientherapie geht es darum, diese Dynamiken gemeinsam sichtbar zu machen und neue Wege im Miteinander zu entwickeln.</p>
              <p className={styles.newWaysContext}>Familien sind lebendige Systeme, die durch Krankheiten, Trennungen, Patchwork-Konstellationen oder Verluste vor große Herausforderungen gestellt werden.</p>
              <p className={styles.newWaysBody}>In der Therapie bekommen die unterschiedlichen Sichtweisen und Bedürfnisse der Familienmitglieder Raum. Ziel ist es, gegenseitiges Verständnis zu fördern, festgefahrene Muster zu erkennen und neue Formen der Kommunikation und des Umgangs miteinander zu entwickeln.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className={`section ${styles.everyVoice}`} aria-labelledby="every-voice-title">
        <div className={`container ${styles.everyVoiceGrid}`}>
          <div className={styles.everyVoiceCopy}>
            <h2 id="every-voice-title">Raum für jede<br /><em>Stimme</em></h2>
            <h3>
              <span className={styles.everyVoiceQuoteLine}>Veränderung beginnt oft dort, wo wir aufhören,</span>{" "}
              <span className={styles.everyVoiceQuoteLine}>gegeneinander zu kämpfen, und beginnen,</span>{" "}
              <em className={styles.everyVoiceQuoteLine}>einander besser zu verstehen.</em>
            </h3>
            <p className={styles.everyVoiceBody}>
              <span><span className={styles.everyVoiceEmphasis}>Mir ist wichtig, einen geschützten und wertschätzenden Rahmen zu schaffen,</span> in dem jede Person gesehen und gehört werden kann. Gerade wenn unterschiedliche</span>{" "}
              <span>Bedürfnisse aufeinandertreffen, braucht es manchmal Unterstützung von außen, um wieder miteinander in Verbindung zu kommen.</span>
              <a href="/kontakt" className={styles.everyVoiceContact}>
                <Image src="/images/kontakt-aufnehmen-vektor-button.svg" alt="Kontakt aufnehmen" width={1580} height={430} unoptimized className={styles.everyVoiceContactGraphic} />
              </a>
            </p>
          </div>
          <Image src={roomPhoto} alt="Frau und Hund im hellen Ordinationsraum" sizes="(max-width: 760px) 100vw, (max-width: 1000px) 45vw, 54vw" className={styles.everyVoicePhoto} />
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
