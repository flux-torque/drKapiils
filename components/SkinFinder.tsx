"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BRANDS, FACES, byId, concernLabel, rupees } from "@/lib/catalog";
import { ProductPic, Stepper } from "@/components/order";
import { useToast } from "@/components/toast";

/** Shop by skin: pick the face whose skin feels most like yours, see what suits it. */
export function SkinFinder() {
  const [chosen, setChosen] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const match = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const toast = useToast();

  useEffect(() => {
    if (chosen === null || !row.current || !match.current) return;
    const behavior: ScrollBehavior = calm ? "auto" : "smooth";
    const r = match.current.getBoundingClientRect();
    const bar = document.getElementById("bar");
    const room = innerHeight - (bar ? 90 : 0);
    if (r.bottom > room) scrollBy({ top: Math.min(r.bottom - room + 16, r.top - 84), behavior });
  }, [chosen, calm]);

  const f = chosen === null ? null : FACES[chosen];
  const p = f ? byId(f.lead) : null;

  return (
    <section className="skin" id="skin">
      <p className="eyebrow">Shop by skin</p>
      <h2>Whose skin feels most like yours?</h2>
      <div className="faces" ref={row}>
        {FACES.map((face, i) => (
          <button
            key={face.id}
            type="button"
            className="face"
            style={{ "--tone": face.tone, "--at": face.at } as React.CSSProperties}
            aria-pressed={i === chosen}
            aria-label={`That’s me: ${concernLabel(face.id)}. ${face.alt}`}
            onClick={() => setChosen(i)}
          >
            <span className="face-pic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/assets/face-${face.id}.webp`} width={675} height={1152} alt="" loading="lazy" />
              <span className="face-tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" /></svg></span>
            </span>
            <span className="face-name">{concernLabel(face.id)}</span>
            <span className="face-btn" aria-hidden="true">That’s me</span>
          </button>
        ))}
      </div>

      <div id="match" ref={match} aria-live="polite" hidden={!f} style={f ? ({ "--tone": f.tone } as React.CSSProperties) : undefined} key={f?.id}>
        {f && p && (
          <>
            <div className="close-up">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/assets/face-${f.id}.webp`} width={675} height={1152} alt={f.alt} style={{ "--at": f.at } as React.CSSProperties} />
            </div>
            <div className="lead-pic"><ProductPic p={p} /></div>
            <div className="lead-text">
              <p className="for eyebrow">For {concernLabel(f.id).toLowerCase()}</p>
              <h3>{p.name}</h3>
              <p className="meta">{BRANDS[p.brand].name}, {p.size}</p>
              <p>{p.line}</p>
              <p className="use">{p.use}</p>
              <div className="buy"><b>{rupees(p.price)}</b><Stepper p={p} /></div>
              {f.also.length > 0 && (
                <div className="also">
                  <h4>Also suits this skin</h4>
                  <ul>
                    {f.also.map(byId).map((q) => (
                      <li key={q.id}>
                        <ProductPic p={q} />
                        <span>{q.name}<b>{rupees(q.price)}</b></span>
                        <Stepper p={q} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <button type="button" className="btn ghost explore" onClick={() => toast()}>
                Explore {BRANDS[p.brand].name} <span aria-hidden="true">→</span>
              </button>
            </div>
          </>
        )}
      </div>
      <p className="small">Faces are computer-generated for this demo. Product matches are a guide, not medical advice.</p>
    </section>
  );
}
