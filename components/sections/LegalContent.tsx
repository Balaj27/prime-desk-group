import Image from "next/image";
import Appear from "@/components/ui/Appear";
import Button from "@/components/ui/Button";
import type pages from "@/data/pages.json";
import styles from "./LegalContent.module.css";

type Props = {
  content: {
    heading: string;
    description: string;
    updatedAt: string;
    rows: {
      heading: string;
      blocks: { text: string }[];
      links?: { href: string; label: string }[];
      cta?: boolean;
    }[];
  };
  cta: typeof pages.legal.shared.cta;
};

const updatedDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export default function LegalContent({ content, cta }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Appear>
            <h1 className="h1">{content.heading}</h1>
          </Appear>
          <Appear delay={0.1}>
            <p className={`body18 ${styles.description}`}>{content.description}</p>
          </Appear>
          <Appear delay={0.2} className={styles.updated}>
            <Image src="/images/icon-updated.svg" alt="" width={22} height={22} unoptimized />
            <span>
              Last updated <time dateTime={content.updatedAt}>{updatedDate.format(new Date(content.updatedAt))}</time>
            </span>
          </Appear>
        </div>

        {content.rows.map((row) => (
          <section key={row.heading} className={styles.row}>
            <h2>{row.heading}</h2>
            <div className={styles.body}>
              {row.blocks.map((block, index) => (
                <p key={index}>{block.text}</p>
              ))}
              {row.links && (
                <ul className={styles.links}>
                  {row.links.map((link) => (
                    <li key={link.href}><a href={link.href}>{link.label}</a></li>
                  ))}
                </ul>
              )}
              {row.cta && <Button href={cta.href} label={cta.label} variant="dark" arrow={false} className={styles.cta} />}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
