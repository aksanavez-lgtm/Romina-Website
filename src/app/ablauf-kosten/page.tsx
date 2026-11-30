import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import styles from "./ablauf-kosten.module.css";

export const metadata: Metadata = {
  title: "Ablauf & Kosten | Mag. Romina Lauzensky",
  description: "Informationen zu Ablauf und Kosten der Psychotherapie bei Mag. Romina Lauzensky.",
  alternates: { canonical: "/ablauf-kosten" },
};

export default function AblaufKostenPage() {
  return <>
    <main id="inhalt" tabIndex={-1} className={styles.page}>
      <section className="section" aria-labelledby="ablauf-kosten-title">
        <div className={`container ${styles.inner}`}>
          <p className="eyebrow">Psychotherapie</p>
          <h1 id="ablauf-kosten-title">Ablauf &amp; Kosten</h1>
          <p className={styles.intro}>Sie haben Fragen zum Ablauf oder zu den Kosten? Ich beantworte sie gerne persönlich.</p>
        </div>
      </section>
      <section className={`section ${styles.detailsSection}`} aria-label="Informationen zu Ablauf und Kosten">
        <div className={`container ${styles.grid}`}>
          <article className={styles.item}>
            <h2>Erstgespräch</h2>
            <p>Das Erstgespräch dient dem gegenseitigen Kennenlernen und bietet Ihnen die Möglichkeit herauszufinden, ob Sie sich eine psychotherapeutische Begleitung bei mir vorstellen können. Mir ist wichtig, dass Sie sich bei mir gut aufgehoben fühlen, damit wir uns gemeinsam Ihren Anliegen und Zielen widmen können.</p>
          </article>
          <article className={styles.item}>
            <h2>Zielgruppe</h2>
            <p>Mein Therapieangebot richtet sich an Jugendliche, Erwachsene und ältere Menschen sowie Paare und Familien.</p>
          </article>
          <article className={styles.item}>
            <h2>Meine Schweigepflicht</h2>
            <p>Da Psychotherapie immer eine sehr private und intime Angelegenheit ist, bin ich gemäß §15 des Psychotherapiegesetzes zur Verschwiegenheit verpflichtet. Sie können sich also voll Vertrauen mit allen Ihren Anliegen an mich wenden.</p>
          </article>
          <article className={styles.item}>
            <h2>Absageregelung</h2>
            <p>Die Einhaltung gemeinsamer Termine ist für den psychotherapeutischen Prozess notwendig, weil darin die gegenseitige Wertschätzung zum Ausdruck gebracht wird. Daher sind Terminabsagen bitte 48 Stunden (2 Werktage) vorher per SMS oder E-Mail abzusagen.</p>
          </article>
          <article className={styles.item}>
            <h2>Kosten</h2>
            <p>Ich gebe Ihnen gerne persönlich eine Auskunft über die Preisgestaltung, unter besonderen Umständen ist auch ein Sozialtarif möglich. Ihre Gesundheitskasse gewährleistet Ihnen jedenfalls einen Kostenzuschuss.</p>
            <p>BVAEB 50,20 € SVS 50,- € ÖGK 33,70 € KfA 37,- €</p>
          </article>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
