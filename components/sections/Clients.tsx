import Reveal from "@/components/ui/Reveal";
import Ticker from "@/components/ui/Ticker";
import type content from "@/data/landing-page.json";
import styles from "./Clients.module.css";

type Props = { content: typeof content.clients };

export default function Clients({ content: clients }: Props) {
  return (
    <section className={styles.section}>
      <Reveal className={styles.header}>
        <h2 className="h1">{clients.heading}</h2>
      </Reveal>
      <Ticker gap={20}>
        {clients.cards.map(({ label, icon }) => (
          <div key={label} className={styles.block}>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
              <use href={`/images/client-icons.svg#${icon}`} />
            </svg>
            <span className={styles.label}>{label}</span>
          </div>
        ))}
      </Ticker>
    </section>
  );
}
