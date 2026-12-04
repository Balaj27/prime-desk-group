import Image from "next/image";
import { Fragment } from "react";
import Reveal from "@/components/ui/Reveal";
import type page from "@/data/pages.json";
import styles from "./ContactChannels.module.css";

type Props = { content: typeof page.contact.channels };

/** Lets a long email address wrap at the @ instead of mid-word. */
function breakAtSign(text: string) {
  const [before, after] = text.split("@");
  if (!after) return text;
  return (
    <Fragment>
      {before}
      <wbr />@{after}
    </Fragment>
  );
}

export default function ContactChannels({ content }: Props) {
  const [location, ...channels] = content.items;

  return (
    <section className={styles.section}>
      <Reveal className={styles.container}>
        <div className={styles.postcard}>
          <h2 className={styles.heading}>{content.heading}</h2>
          <div className={styles.location}>
            <span className={styles.stamp}>
              <Image src={location.icon} alt="" width={25} height={25} unoptimized />
            </span>
            <div>
              <p className={styles.label}>{location.description}</p>
              <p className={styles.city}>{location.title}</p>
            </div>
          </div>
        </div>
        <ul className={styles.channels}>
          {channels.map((item) => (
            <li key={item.title}>
              <a className={styles.channel} href={item.href}>
                <span className={styles.channelHeader}>
                  <span className={styles.icon}>
                    <Image src={item.icon} alt="" width={21} height={21} unoptimized />
                  </span>
                  <span className={styles.label}>{item.description}</span>
                </span>
                <span className={styles.value}>{breakAtSign(item.title)}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
