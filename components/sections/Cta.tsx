import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type content from "@/data/landing-page.json";
import styles from "./Cta.module.css";

type Props = { content: typeof content.cta };

export default function Cta({ content: cta }: Props) {
  return (
    <section className={styles.section}>
      {cta.description && (
        <Reveal>
          <p className={`body18 ${styles.description}`}>{cta.description}</p>
        </Reveal>
      )}
      <Reveal delay={cta.description ? 0.1 : 0}>
        <Button href={cta.button.href} label={cta.button.label} />
      </Reveal>
    </section>
  );
}
