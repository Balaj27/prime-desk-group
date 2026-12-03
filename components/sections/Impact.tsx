import Appear from "@/components/ui/Appear";
import type page from "@/data/pages.json";
import styles from "./Impact.module.css";

type Props = { content: typeof page.about.impact };

export default function Impact({ content: impact }: Props) {
  const { review } = impact;
  return (
    <section className={styles.section}>
      <Appear className={styles.container}>
        <article className={styles.review}>
          <p className={styles.quote}>{review.quote}</p>
          <div className={styles.author}>
            <span className={styles.initials} aria-hidden="true">
              {review.initials}
            </span>
            <div>
              <p className={styles.name}>{review.name}</p>
              <p className="body18">{review.role}</p>
            </div>
          </div>
        </article>
      </Appear>
    </section>
  );
}
