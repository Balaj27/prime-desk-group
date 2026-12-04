"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import type content from "@/data/landing-page.json";
import styles from "./Nav.module.css";

type Props = { content: typeof content.nav; overlay?: boolean };

export default function Nav({ content: nav, overlay = false }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const viewport = window.matchMedia("(max-width: 809.98px)");
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const handleResize = () => {
      if (!viewport.matches) setMenuOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menuButton.current?.focus();
      setMenuOpen(false);
    };

    viewport.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleEscape);
    return () => {
      root.style.overflow = previousOverflow;
      viewport.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!overlay) return;

    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  return (
    <nav
      className={styles.nav}
      data-open={menuOpen}
      data-overlay={overlay}
      data-scrolled={scrolled}
      aria-label="Main"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className={styles.container}>
        <a href="/" className={styles.logo} data-logo-on-dark={overlay || undefined}>
          <Image src="/images/primedesk-logo.png" alt={nav.name} width={6000} height={1170} unoptimized />
        </a>

        <div className={styles.links}>
          {nav.links.map((link) => (
            <a key={link.label} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </div>

        <div className={styles.cta}>
          <Button href={nav.cta.href} label={nav.cta.label} />
        </div>

        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close menu" : "Menu"}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true"><span /></span>
        </button>
      </div>

      <div className={styles.menuBackdrop} aria-hidden="true" onClick={() => {
        menuButton.current?.focus();
        setMenuOpen(false);
      }} />
      <div id={menuId} className={styles.menu} inert={!menuOpen}>
        <ul className={styles.menuList}>
          {nav.menuGroups.flatMap((group) => group.links).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={styles.menuLink}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className={styles.menuCta} href={nav.cta.href} onClick={() => setMenuOpen(false)}>
          {nav.cta.label}
        </a>
      </div>
    </nav>
  );
}
