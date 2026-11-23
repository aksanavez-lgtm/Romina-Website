import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { CenteredHeroText } from "../einzeltherapie/centered-hero-text";
import heroPhoto from "../../../../public/images/familientherapie-hero-natural-hair-fullhd.webp";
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
            <p>Familien sind lebendige Systeme, die durch Krankheiten, Trennungen, Patchwork-Konstellationen oder Verluste vor große Herausforderungen gestellt werden.</p>
          </CenteredHeroText>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
