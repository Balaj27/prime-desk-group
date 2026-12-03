import Appear from "@/components/ui/Appear";
import type pages from "@/data/pages.json";
import styles from "./PageIntro.module.css";

export default function PageIntro({ content }: { content: typeof pages.about.hero }) {
  return (
    <section className={styles.section}>
      <Appear className={styles.container}>
        <h1 className="h1">{content.heading}</h1>
        <div className={styles.copy}>
          <p><strong>{content.lead}</strong> {content.overview}</p>
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Appear>
    </section>
  );
}
