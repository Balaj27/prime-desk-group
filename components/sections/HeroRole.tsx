"use client";

import { useEffect, useState } from "react";
import type content from "@/data/landing-page.json";
import styles from "./Hero.module.css";

const ROLE_INTERVAL_MS = 2600;

type Props = { headline: typeof content.hero.headline; subhead: string };

export default function HeroRole({ headline, subhead }: Props) {
  const { prefix, suffix, roles } = headline;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const syncRotation = () => {
      window.clearInterval(timer);
      if (motionPreference.matches) return;
      timer = window.setInterval(() => {
        setIndex((current) => (current + 1) % roles.length);
      }, ROLE_INTERVAL_MS);
    };

    syncRotation();
    motionPreference.addEventListener("change", syncRotation);
    return () => {
      window.clearInterval(timer);
      motionPreference.removeEventListener("change", syncRotation);
    };
  }, [roles.length]);

  const role = roles[index];

  return (
    <>
      <svg key={role.label} className={styles.backdropIcon} viewBox="0 0 256 256" aria-hidden="true">
        <use href={`/images/hero-icons.svg#${role.icon}`} />
      </svg>
      <div className={styles.intro}>
        <h1 className={styles.headline} aria-label={`${prefix} ${roles[0].label}, ${suffix}.`} data-wide-role={role.label.length >= 28}>
          {prefix} <span key={role.label} className={styles.role}>{role.label}</span>, <span className={styles.suffix}>{suffix}.</span>
        </h1>
        <p className={styles.subhead}>{subhead}</p>
      </div>
    </>
  );
}
