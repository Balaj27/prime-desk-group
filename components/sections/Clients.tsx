import Reveal from "@/components/ui/Reveal";
import Ticker from "@/components/ui/Ticker";
import type content from "@/data/landing-page.json";
import styles from "./Clients.module.css";

type Props = {
  content: typeof content.clients;
  layout?: "inline";
  /** Keeps the tablet layout up to 1440px instead of 1200px, as inner pages do. */
  tabletUntil1440?: boolean;
};

export default function Clients({ content: clients, layout, tabletUntil1440 = false }: Props) {
  return (
    <section className={styles.section} data-layout={layout} data-tablet-until-1440={tabletUntil1440}>
      <Reveal className={styles.header}>
        <h2 className={`h1 ${styles.heading}`}>{clients.heading}</h2>
      </Reveal>
      <Ticker gap={20}>
        {clients.cards.map(({ label, icon, lineIcon }) => (
          <div key={label} className={styles.block}>
            {layout === "inline" ? (
              <svg className={styles.lineIcon} viewBox="0 0 24 24" aria-hidden="true">
                <use href={`/images/client-icons.svg#${lineIcon}`} />
              </svg>
            ) : (
              <span className={styles.icon} aria-hidden="true">{icon}</span>
            )}
            <span className={styles.label}>{label}</span>
          </div>
        ))}
      </Ticker>
    </section>
  );
}
