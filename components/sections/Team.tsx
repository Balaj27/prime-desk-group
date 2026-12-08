import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type page from "@/data/pages.json";
import styles from "./Team.module.css";

type Props = { content: typeof page.about.team };

export default function Team({ content: team }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Reveal soft className={styles.header}>
          <h2 className="h1">{team.heading}</h2>
        </Reveal>

        <div className={styles.grid}>
          {team.members.map((member, index) => (
            <Reveal key={member.name} soft delay={0.1 + index * 0.1}>
              <article className={styles.member}>
                <div className={styles.photo}>
                  <Image
                    src={member.image}
                    alt={`${member.name} at PrimeDesk`}
                    fill
                    sizes="(width < 810px) calc(100vw - 40px), (width < 1024px) calc(50vw - 40px), (width < 1260px) calc(25vw - 30px), 285px"
                    quality={85}
                  />
                </div>
                <h3>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
