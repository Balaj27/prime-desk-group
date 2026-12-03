import Image from "next/image";
import type { CSSProperties } from "react";
import type content from "@/data/landing-page.json";
import styles from "./Values.module.css";

type Props = {
  content: Omit<typeof content.values, "description"> & { description?: string; image: { position?: string } };
  imageLeftOnDesktop?: boolean;
  /** Keeps the tablet layout up to 1440px instead of 1200px, as inner pages do. */
  tabletUntil1440?: boolean;
};
type Value = Props["content"]["items"][number];

function ValueCard({ value, row }: { value: Value; row: number }) {
  return (
    <article className={styles.card} style={{ "--value-row": row } as CSSProperties}>
      <Image src={value.icon} alt="" width={44} height={44} unoptimized />
      <div className={styles.text}>
        <h3>{value.title}</h3>
        <p>{value.description}</p>
      </div>
    </article>
  );
}

export default function Values({ content: values, imageLeftOnDesktop = false, tabletUntil1440 = false }: Props) {
  const cards = values.items.map((value, index) => ({ value, row: index + 1 }));
  // The smaller layout splits the cards between both columns.
  const [left, right] =
    cards.length === 3
      ? [cards.slice(0, 1), cards.slice(1)]
      : [cards.filter((_, index) => index % 2 === 0), cards.filter((_, index) => index % 2 === 1)];
  return (
    <section className={styles.section} data-image-left-on-desktop={imageLeftOnDesktop} data-tablet-until-1440={tabletUntil1440}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="h1">{values.heading}</h2>
          {values.description && <p className={`body18 ${styles.description}`}>{values.description}</p>}
        </div>
        <div className={styles.columns} style={{ "--value-count": cards.length } as CSSProperties}>
          <div className={styles.column}>
            <div className={styles.image}>
              <Image
                src={values.image.src}
                alt={values.image.alt}
                fill
                sizes="(max-width: 809px) 100vw, 590px"
                quality={85}
                style={{ objectPosition: values.image.position }}
              />
            </div>
            {left.map(({ value, row }) => (
              <ValueCard key={value.title} value={value} row={row} />
            ))}
          </div>
          <div className={styles.column}>
            {right.map(({ value, row }) => (
              <ValueCard key={value.title} value={value} row={row} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
