import Button from "@/components/ui/Button";
import type content from "@/data/landing-page.json";
import HeroRole from "./HeroRole";
import styles from "./Hero.module.css";

type Props = { content: typeof content.hero };

export default function Hero({ content: hero }: Props) {
  return (
    <section className={styles.banner}>
      <HeroRole headline={hero.headline} subhead={hero.subhead} />
      <div className={styles.bottom}>
        <div className={styles.actions}>
          <Button href={hero.primaryCta.href} label={hero.primaryCta.label} variant="white" />
          <Button href={hero.secondaryCta.href} label={hero.secondaryCta.label} variant="outline" />
        </div>
        <div className={styles.tags}>
          {hero.tags.map((tag) => (
            <a key={tag.label} href={tag.href} className={styles.tag}>
              {tag.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
