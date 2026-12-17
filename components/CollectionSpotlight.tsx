"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useToast } from "@/components/toast";

/**
 * Two collections, one story. A single `selected` state drives the pill, the lamp and its light,
 * the description, the label emphasis and the CTA. The photo never changes: a pendant lamp on a
 * track above it slides to the chosen collection and lights it, while the other falls darker.
 * To swap in a final photograph, replace PHOTO and adjust each `spot`.
 */
const PHOTO = {
  src: "/images/collections-together.webp",
  width: 1248,
  height: 668,
  alt: "Dr. Kapiil’s Vitamin C Face Serum and Ceramide Moisturiser on the left, and Satyaa’s SPF 50 Sunscreen and Hydrating Gel Moisturiser on the right, on stone pedestals in one shared photograph",
};

const COLLECTIONS = [
  {
    id: "dr-kapiils",
    tab: "Dr. Kapiil’s",
    tabSub: null,
    heading: "The Signature Collection",
    label: "Dr. Kapiil’s",
    description: "Discover our signature range of thoughtfully formulated skincare essentials, created to make everyday care simple and meaningful.",
    stageTitle: "Dr. Kapiil’s",
    stageSub: "Signature Collection",
    spot: 0.26, // horizontal centre of the product group on the stage, 0–1
  },
  {
    id: "satyaas",
    tab: "Satyaa’s",
    tabSub: "by Dr. Kapiil’s",
    heading: "Satyaa’s",
    label: "by Dr. Kapiil’s",
    description: "Discover another expression of thoughtful skincare, bringing a gentle approach to your everyday moments of care.",
    stageTitle: "Satyaa’s",
    stageSub: "by Dr. Kapiil’s",
    spot: 0.71,
  },
] as const;

type CollectionId = (typeof COLLECTIONS)[number]["id"];

export function CollectionSpotlight() {
  const [selected, setSelected] = useState<CollectionId>("dr-kapiils");
  const calm = useReducedMotion();
  const toast = useToast();
  const name = useId();
  const index = COLLECTIONS.findIndex((c) => c.id === selected);
  const active = COLLECTIONS[index];

  // The lamp sways as it travels: it lags behind as it sets off, then swings past as it stops.
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; }, []);
  const dir = index === 1 ? 1 : -1;
  const sway = mounted.current && !calm;

  // Each rig is twice the width of what it covers, with the lamp and the light at its centre,
  // so moving them is a single transform: x = (spot − 1) × 50% of the rig's own width.
  const rigX = `${(active.spot - 1) * 50}%`;
  const travel = calm ? { duration: 0.2 } : { duration: 0.8, ease: [0.45, 0, 0.25, 1] as const };
  const pillMove = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 520, damping: 42, mass: 0.9 };

  return (
    <section className="cs" id="collections" aria-labelledby="cs-title">
      <div className="cs-grid">
        <div className="cs-story">
          <p className="eyebrow">Collections by Dr. Kapiil’s</p>
          <h2 id="cs-title">Two collections.<br />One story.</h2>
          <p className="cs-intro">
            We bring together <b>Dr. Kapiil’s</b> and <b>Satyaa’s</b> under one roof, united by a shared belief in thoughtful skincare.
          </p>
        </div>

        <fieldset className="cs-switch">
          <legend className="vh">Choose a collection</legend>
          <motion.span className="cs-thumb" aria-hidden="true" initial={false} animate={{ x: `${index * 100}%` }} transition={pillMove} />
          {COLLECTIONS.map((c) => (
            <label key={c.id} className={c.id === selected ? "on" : undefined}>
              <input type="radio" name={name} value={c.id} checked={c.id === selected} onChange={() => setSelected(c.id)} />
              <span>{c.tab}{c.tabSub && <small>{c.tabSub}</small>}</span>
            </label>
          ))}
        </fieldset>

        <figure className="cs-stage">
          <div className="cs-ceiling" aria-hidden="true">
            <span className="cs-track" />
            <motion.div className="cs-rig" initial={false} animate={{ x: rigX }} transition={travel}>
              <motion.div
                key={index}
                className="cs-lamp"
                initial={false}
                animate={sway ? { rotate: [0, 7 * dir, -6 * dir, 2.5 * dir, 0] } : { rotate: 0 }}
                transition={{ duration: 1.6, times: [0, 0.3, 0.62, 0.84, 1], ease: "easeInOut" }}
              >
                <Lamp />
              </motion.div>
            </motion.div>
          </div>
          <div className="cs-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO.src} width={PHOTO.width} height={PHOTO.height} alt={PHOTO.alt} loading="lazy" />
            <motion.div className="cs-rig" aria-hidden="true" initial={false} animate={{ x: rigX }} transition={travel}>
              <span className="cs-shade" />
              <span className="cs-beam" />
              <span className="cs-pool" />
            </motion.div>
          </div>
          <figcaption className="cs-labels">
            {COLLECTIONS.map((c) => (
              <span key={c.id} className={c.id === selected ? "on" : undefined} style={{ left: `${c.spot * 100}%` }}>
                <b>{c.stageTitle}</b>
                <small>{c.stageSub}</small>
              </span>
            ))}
          </figcaption>
        </figure>

        <div className="cs-detail" aria-live="polite">
          {COLLECTIONS.map((c) => {
            const on = c.id === selected;
            return (
              <motion.div
                key={c.id}
                className="cs-desc"
                aria-hidden={!on}
                inert={!on}
                initial={false}
                animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={calm ? { duration: 0.15 } : on ? { duration: 0.3, delay: 0.15, ease: "easeOut" } : { duration: 0.15, ease: "easeIn" }}
              >
                <p className="eyebrow">{c.label}</p>
                <h3>{c.heading}</h3>
                <p>{c.description}</p>
                <button type="button" className="cs-cta" onClick={() => toast()}>Explore Collection <span aria-hidden="true">→</span></button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <p className="cs-close">Two distinct collections. One shared philosophy of care.</p>
    </section>
  );
}

/** A plain pendant lamp: cord, dome shade, a warm rim and the glow of the bulb. */
function Lamp() {
  return (
    <svg viewBox="0 0 80 74" aria-hidden="true">
      <defs>
        <linearGradient id="cs-shade-fill" x1="0" x2="1">
          <stop offset="0" stopColor="#3d1b2c" />
          <stop offset=".42" stopColor="#6e3550" />
          <stop offset=".6" stopColor="#8a4a63" />
          <stop offset="1" stopColor="#3d1b2c" />
        </linearGradient>
        <radialGradient id="cs-bulb" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".45" stopColor="#ffe9c4" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe2b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <line x1="40" y1="0" x2="40" y2="32" stroke="#3d1b2c" strokeWidth="1.6" />
      <rect x="35.5" y="30" width="9" height="8" rx="2" fill="#3d1b2c" />
      <path d="M8 68C8 48 21 37 40 37s32 11 32 31Z" fill="url(#cs-shade-fill)" />
      <ellipse cx="40" cy="68" rx="32" ry="3.6" fill="#ffe7c0" />
      <ellipse cx="40" cy="70" rx="22" ry="7" fill="url(#cs-bulb)" />
    </svg>
  );
}
