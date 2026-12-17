"use client";

import { useEffect, useRef, useState } from "react";
import { BRANDS, PRODUCTS, WHATSAPP_NUMBER, rupees } from "@/lib/catalog";
import { OrderProvider, ProductPic, Stepper, useOrder } from "@/components/order";
import { SkinFinder } from "@/components/SkinFinder";
import { CollectionSpotlight } from "@/components/CollectionSpotlight";
import { Checkout } from "@/components/Checkout";
import { ToastProvider } from "@/components/toast";

export function Shop() {
  return (
    <OrderProvider>
      <ToastProvider>
        <ShopViews />
      </ToastProvider>
    </OrderProvider>
  );
}

/** Two views in one page: the shop, and the order at #your-order. */
function ShopViews() {
  const [ordering, setOrdering] = useState(false);
  const { count, total } = useOrder();
  const wasOrdering = useRef(false);

  useEffect(() => {
    const route = (first: boolean) => {
      const at = location.hash.slice(1), now = at === "your-order", was = wasOrdering.current;
      wasOrdering.current = now;
      setOrdering(now);
      requestAnimationFrame(() => {
        if (now) scrollTo({ top: 0, behavior: "instant" });
        else if (at && at !== "home") document.getElementById(at)?.scrollIntoView({ behavior: was || first ? "instant" : "smooth" });
        else if (!first) scrollTo({ top: 0, behavior: "instant" });
      });
    };
    route(true);
    const onHash = () => route(false);
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("order-page", ordering);
    document.body.classList.toggle("has-bar", !!count && !ordering);
  }, [ordering, count]);

  const items = `${count} ${count === 1 ? "item" : "items"}`;

  return (
    <>
      <a className="skip" href="#products">Skip to products</a>
      <p className="notice">Order on WhatsApp. No account needed.</p>
      <header className="top">
        <a className="logo" href="#home">Dr. Kapiil’s</a>
        <nav className="links back" aria-label="Order"><a href="#products">Back to products</a></nav>
        <nav className="links" aria-label="Main"><a href="#skin">Shop by skin</a><a href="#collections">Collections</a><a href="#products">Products</a><a href="#help">Help</a></nav>
        <a className="bag" href="#your-order" aria-label={count ? `Your order, ${items}` : "Your order"}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l1 13H4Z" /><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" strokeLinecap="round" /></svg>
          {count > 0 && <b>{count}</b>}
        </a>
      </header>

      <main id="home" hidden={ordering}>
        <section className="hero">
          <picture>
            <source media="(max-width: 1000px)" srcSet="/assets/hero-tall.webp" width={1200} height={1440} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/hero-wide.webp" width={2400} height={1110} alt="The four products on pale stone blocks with champa flowers, in soft window light" fetchPriority="high" />
          </picture>
          <div className="hero-card notch">
            <div className="notch-in">
              <p className="eyebrow">The house of Dr. Kapiil’s</p>
              <h1>Thoughtfully crafted skincare</h1>
              <p>Find the face whose skin feels like yours, and see what suits it.</p>
              <a className="btn" href="#skin">Find my match</a>
            </div>
            <Dot />
          </div>
        </section>

        <Facts />
        <SkinFinder />
        <CollectionSpotlight />

        <section className="shop" id="products">
          <p className="eyebrow">The shop</p>
          <h2>All four products</h2>
          <ul className="cards">
            {PRODUCTS.map((p, i) => (
              <li
                key={p.id}
                id={PRODUCTS.findIndex((q) => q.brand === p.brand) === i ? `shop-${p.brand}` : undefined}
                className="card notch"
                style={{ "--w": p.w, "--h": p.h } as React.CSSProperties}
              >
                <div className="notch-in">
                  <div className={`shelf ${p.brand}`}><ProductPic p={p} /></div>
                  <h3>{p.name}</h3>
                  <p className="meta">{BRANDS[p.brand].name}, {p.size}</p>
                  <p className="line">{p.line}</p>
                  <div className="buy"><b>{rupees(p.price)}</b><Stepper p={p} /></div>
                </div>
                <Dot />
              </li>
            ))}
          </ul>
        </section>

        <section className="help" id="help">
          <h2>Help</h2>
          <div>
            <details open><summary>How do I order?</summary><p>Add the products you want, then press Review order. Fill in your name, phone and address, then open WhatsApp with your order written out. Press Send and it reaches us.</p></details>
            <details><summary>Shipping and returns</summary><p>Delivery areas, times, charges and the returns policy will appear here once Dr. Kapiil’s confirms them.</p></details>
            <details><summary>Privacy and terms</summary><p>The approved privacy policy and terms will appear here before launch.</p></details>
          </div>
        </section>
      </main>

      <main id="order" hidden={!ordering}>
        {ordering && <Checkout />}
      </main>

      <footer>
        <div><p className="logo">Dr. Kapiil’s</p><p>Thoughtfully crafted skincare for everyday care.</p></div>
        <nav aria-label="Shop"><b>Shop</b><a href="#skin">Shop by skin</a><a href="#collections">Collections</a><a href="#products">Products</a></nav>
        <nav aria-label="Customer care"><b>Customer care</b><a href="#your-order">Your order</a><a href="#help">Shipping and returns</a><a href="#help">Privacy and terms</a></nav>
        <div>
          <b>Have a question?</b><p>Ask us before you order.</p>
          <a className="btn light" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I have a question about your products.")}`} target="_blank" rel="noopener">Message us on WhatsApp</a>
        </div>
        <p className="legal">© 2026 Dr. Kapiil’s. All rights reserved. Products shown are demonstration products.</p>
      </footer>

      {count > 0 && !ordering && (
        <div className="bar" id="bar">
          <p role="status"><b>{items}</b> <span>{rupees(total)}</span></p>
          <a className="btn" href="#your-order">Review order</a>
        </div>
      )}
    </>
  );
}

function Facts() {
  return (
    <ul className="facts">
      <li><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="8" /><path d="M5 29c1.5-6 6-8 11-8s9.5 2 11 8M13 12.5v.5M19 12.5v.5M13 16.5c2 1.6 4 1.6 6 0" /></svg><p><b>Matched to your skin</b>Six everyday concerns</p></li>
      <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 4h6v5h-6zM9 12a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v16H9zM9 16h10M22 19h6v9h-6zM21.5 16h7v3h-7z" /></svg><p><b>Two collections</b>Dr. Kapiil’s and Satyaa’s</p></li>
      <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27l1.7-5.6A11 11 0 1 1 11 25.5ZM11.5 14h9M11.5 18h6" /></svg><p><b>Order on WhatsApp</b>Talk to us directly</p></li>
      <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9h26v15H3z" /><circle cx="16" cy="16.5" r="4" /><path d="M7 13v7M25 13v7" /></svg><p><b>Cash on delivery or UPI</b>Choose when you order</p></li>
    </ul>
  );
}

/** The solid circle that sits in a notched card's cut corner. Decoration only. */
function Dot() {
  return (
    <span className="notch-dot" aria-hidden="true">
      <svg viewBox="0 0 16 16"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /></svg>
    </span>
  );
}
