"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Appear from "@/components/ui/Appear";
import type page from "@/data/pages.json";
import styles from "./ContactHero.module.css";

type Props = { content: typeof page.contact.hero };
type Status = "idle" | "sending" | "sent" | "error";
const steps = ["services", "goals", "contact"] as const;
type Step = (typeof steps)[number];
const stepLabels: Record<Step, string> = { services: "Services", goals: "What you need", contact: "Your details" };
const serviceIcons: Record<string, string> = {
  "Digital marketing": "M3 10v4h4l10 4V6L7 10H3Zm4 4 2 6h3l-2-5m10-6 2-1m-2 4h2m-2 3 2 1",
  "Web and creative": "M3 5h18v14H3zM3 9h18m-12 3-2 2 2 2m6-4 2 2-2 2",
  "Brand and documents": "M6 3h8l4 4v14H6zM14 3v5h4m-9 4h6m-6 4h6",
  "Events and PR": "M3 6h18v15H3zM7 3v6m10-6v6M3 11h18m-13 5 2 2 4-4",
};

export default function ContactHero({ content: hero }: Props) {
  const { form } = hero;
  const [step, setStep] = useState<Step>("services");
  const [direction, setDirection] = useState<"forward" | "back">();
  const [needsError, setNeedsError] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const stepNumber = steps.indexOf(step) + 1;
  const sent = status === "sent";
  const sending = status === "sending";

  // Links from a service row name that service, so its checkbox starts ticked.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (!service) return;
    formRef.current?.querySelectorAll<HTMLInputElement>('input[name="needs"]').forEach((input) => {
      if (input.value === service) input.checked = true;
    });
  }, []);

  useEffect(() => {
    if (direction) formRef.current?.querySelector<HTMLElement>("[data-active-heading]")?.focus();
  }, [step, direction, sent]);

  const goBack = () => {
    setDirection("back");
    setStatus("idle");
    setStep(step === "contact" ? "goals" : "services");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending || sent) return;

    const element = event.currentTarget;
    const data = new FormData(element);
    if (step === "services") {
      if (!data.has("needs")) {
        setNeedsError(true);
        element.querySelector<HTMLInputElement>('input[name="needs"]')?.focus();
        return;
      }
      setDirection("forward");
      setStep("goals");
      return;
    }
    if (step === "goals") {
      setDirection("forward");
      setStep("contact");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          company: data.get("company"),
          needs: data.getAll("needs"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      element.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Appear className={styles.content}>
          <div className={styles.intro}>
            <Image
              src={hero.image.src}
              alt=""
              fill
              sizes="(width < 810px) calc(100vw - 58px), (width < 1024px) calc(100vw - 82px), (width < 1260px) calc(38vw - 31px), 448px"
              quality={85}
              loading="eager"
            />
            <div className={styles.introCopy}>
              <h1>{hero.heading}</h1>
            </div>
          </div>
          <form ref={formRef} className={styles.form} data-direction={direction} onSubmit={handleSubmit}>
            <div className={styles.flow} hidden={sent}>
              <p id="contact-step-count" className={styles.srOnly}>Step {stepNumber} of {steps.length}</p>
              <ol className={styles.progress} aria-label="Contact form progress">
                {steps.map((item, index) => (
                  <li key={item} aria-current={item === step ? "step" : undefined} data-complete={index + 1 < stepNumber}>
                    <span aria-hidden="true">{index + 1 < stepNumber ? "✓" : index + 1}</span>
                    {stepLabels[item]}
                  </li>
                ))}
              </ol>
              <div className={styles.stage}>
                <div className={styles.panel} hidden={step !== "services"}>
                  <h2 id="contact-services" tabIndex={-1} aria-describedby="contact-step-count" data-active-heading={step === "services" ? "" : undefined}>
                    {form.needs.label}
                  </h2>
                  <fieldset className={styles.needs} aria-labelledby="contact-services" aria-describedby="contact-services-hint">
                    <p id="contact-services-hint">Pick all that apply.</p>
                    <div className={styles.options} onChange={() => setNeedsError(false)}>
                      {form.needs.options.map((option) => (
                        <label key={option} className={styles.option}>
                          <svg className={styles.serviceIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={serviceIcons[option]} />
                          </svg>
                          <span>{option}</span>
                          <input type="checkbox" name="needs" value={option} />
                        </label>
                      ))}
                    </div>
                    {needsError && <p className={styles.error} role="alert">Select at least one option to continue.</p>}
                  </fieldset>
                </div>
                <div className={styles.panel} hidden={step !== "goals"}>
                  <h2 id="contact-goals" tabIndex={-1} aria-describedby="contact-step-count" data-active-heading={step === "goals" ? "" : undefined}>
                    {form.message.label}
                  </h2>
                  <div className={styles.field}>
                    <textarea aria-labelledby="contact-goals" name="message" maxLength={4000} placeholder={form.message.placeholder} />
                  </div>
                </div>
                <div className={styles.panel} hidden={step !== "contact"}>
                  <h2 id="contact-details" tabIndex={-1} aria-describedby="contact-step-count" data-active-heading={step === "contact" && !sent ? "" : undefined}>
                    {form.contactHeading}
                  </h2>
                  <p>{form.replyTime}</p>
                  <fieldset className={styles.names} aria-labelledby="contact-details" disabled={step !== "contact"}>
                    <label className={styles.field}>
                      {form.name.label}
                      <input type="text" name="name" autoComplete="name" required maxLength={120} placeholder={form.name.placeholder} />
                    </label>
                    <label className={styles.field}>
                      {form.email.label}
                      <input type="email" name="email" autoComplete="email" required maxLength={200} placeholder={form.email.placeholder} />
                    </label>
                    <label className={styles.field}>
                      {form.phone.label}
                      <input type="tel" name="phone" autoComplete="tel" maxLength={40} placeholder={form.phone.placeholder} />
                    </label>
                    <label className={styles.field}>
                      {form.company.label}
                      <input type="text" name="company" autoComplete="organization" maxLength={160} placeholder={form.company.placeholder} />
                    </label>
                  </fieldset>
                </div>
              </div>
              <div className={styles.actions}>
                {step !== "services" && (
                  <button type="button" className={styles.back} onClick={goBack} disabled={sending}>
                    <span aria-hidden="true">←</span> Back
                  </button>
                )}
                <button type="submit" className={styles.submit} disabled={sending}>
                  {sending ? form.sendingLabel : step === "contact" ? form.submitLabel : "Next"}
                  {!sending && <span aria-hidden="true">→</span>}
                </button>
              </div>
            </div>
            {/* Hidden from people; bots that fill it are ignored by the API route. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />
            <div role="status">
              {sent && <h2 className={styles.success} tabIndex={-1} data-active-heading="">{form.success}</h2>}
              {status === "error" && <p className={styles.error}>{form.error}</p>}
            </div>
          </form>
        </Appear>
      </div>
    </section>
  );
}
