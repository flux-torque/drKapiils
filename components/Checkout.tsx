"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP_NUMBER, byId, digits, rupees } from "@/lib/catalog";
import { ProductPic, Stepper, useOrder } from "@/components/order";

const FIELDS = ["name", "phone", "address", "city", "pin"] as const;
type Field = (typeof FIELDS)[number];
type Values = Record<Field, string> & { pay: string };

const rules: Record<Field, (v: string) => true | string> = {
  name: (v) => v.trim().length > 1 || "Enter your full name.",
  phone: (v) => /^(91|0)?[6-9]\d{9}$/.test(digits(v)) || "Enter a 10-digit mobile number.",
  address: (v) => v.trim().length > 7 || "Enter your house number, street and area.",
  city: (v) => v.trim().length > 1 || "Enter your city.",
  pin: (v) => /^[1-9]\d{5}$/.test(digits(v)) || "Enter a 6-digit PIN code.",
};
const EMPTY: Values = { name: "", phone: "", address: "", city: "", pin: "", pay: "Cash on delivery" };

/** The order page: check the items, fill in five fields, open WhatsApp with the order written out. */
export function Checkout() {
  const { order, total, clear } = useOrder();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [stage, setStage] = useState<{ kind: "fill" } | { kind: "ready"; url: string } | { kind: "sent" }>({ kind: "fill" });
  const heading = useRef<HTMLHeadingElement>(null);
  const lines = Object.keys(order).map(byId);

  useEffect(() => { if (stage.kind !== "fill") { heading.current?.focus(); scrollTo({ top: 0, behavior: "instant" }); } }, [stage]);

  const check = (id: Field, v = values[id]) => {
    const ok = rules[id](v);
    setErrors((e) => ({ ...e, [id]: ok === true ? "" : ok }));
    return ok === true;
  };

  const set = (id: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [id]: v }));
    if (errors[id]) check(id, v);
  };
  const field = (id: Field) => ({
    id, name: id, value: values[id], onChange: set(id), required: true,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { if (e.target.value) check(id); },
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": `${id}-err`,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const bad = FIELDS.filter((id) => !check(id));
    if (bad.length) {
      const el = document.getElementById(bad[0]);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: "center", behavior: "instant" });
      return;
    }
    // WhatsApp opens with this message typed in. The customer presses Send themselves.
    const text = [
      "*New order, Dr. Kapiil’s*", "",
      ...Object.entries(order).map(([id, q]) => `${q} × ${byId(id).name} (${byId(id).size}): ${rupees(byId(id).price * q)}`),
      `*Total: ${rupees(total)}* (delivery to be confirmed)`, `Payment: ${values.pay}`, "",
      `Name: ${values.name.trim()}`, `Mobile: ${digits(values.phone).slice(-10)}`,
      `Address: ${values.address.trim().replace(/\s*\n\s*/g, ", ")}, ${values.city.trim()} ${digits(values.pin)}`,
    ].join("\n");
    setStage({ kind: "ready", url: `https://wa.me/${digits(WHATSAPP_NUMBER)}?text=${encodeURIComponent(text)}` });
  }

  // The site can't see whether Send was pressed, so it never claims the order went through.
  if (stage.kind === "ready")
    return (
      <div className="done">
        <h1 tabIndex={-1} ref={heading}>Your order is ready</h1>
        <p>Open WhatsApp and press Send. Your order reaches us once you send the message, and we’ll confirm delivery and payment in the chat.</p>
        <a className="btn" href={stage.url} target="_blank" rel="noopener">Open WhatsApp</a>
        <p>
          <button type="button" className="quiet" onClick={() => setStage({ kind: "fill" })}>Change my order</button>{" "}&nbsp;{" "}
          <button type="button" className="quiet" onClick={() => { clear(); setValues(EMPTY); setStage({ kind: "sent" }); }}>I’ve sent it</button>
        </p>
      </div>
    );
  if (stage.kind === "sent")
    return (
      <div className="done">
        <h1 tabIndex={-1} ref={heading}>Thank you</h1>
        <p>We’ll reply to you in WhatsApp.</p>
        <a className="btn" href="#skin">Back to the start</a>
      </div>
    );
  if (!lines.length)
    return (
      <div className="done">
        <h1>Your order is empty</h1>
        <p>Add a product and it will appear here.</p>
        <a className="btn" href="#products">Choose your products</a>
      </div>
    );

  return (
    <div>
      <h1>Your order</h1>
      <div className="order">
        <section className="summary" aria-label="Products in your order">
          <ul>
            {lines.map((p) => (
              <li key={p.id}>
                <ProductPic p={p} />
                <div><b>{p.name}</b><span className="meta">{p.size}, {rupees(p.price)} each</span><Stepper p={p} /></div>
                <b>{rupees(p.price * order[p.id])}</b>
              </li>
            ))}
          </ul>
          <div id="sum">
            <p><span>Delivery</span><span>To be confirmed</span></p>
            <p className="tot"><span>Total</span><b>{rupees(total)}</b></p>
          </div>
        </section>
        <form onSubmit={submit} noValidate>
          <h2>Where should we send it?</h2>
          <div className="field"><label htmlFor="name">Full name</label><input {...field("name")} autoComplete="name" /><p className="err" id="name-err">{errors.name}</p></div>
          <div className="field"><label htmlFor="phone">Mobile number</label><input {...field("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" /><p className="err" id="phone-err">{errors.phone}</p></div>
          <div className="field"><label htmlFor="address">Address</label><textarea {...field("address")} rows={3} autoComplete="street-address" /><p className="err" id="address-err">{errors.address}</p></div>
          <div className="two">
            <div className="field"><label htmlFor="city">City</label><input {...field("city")} autoComplete="address-level2" /><p className="err" id="city-err">{errors.city}</p></div>
            <div className="field"><label htmlFor="pin">PIN code</label><input {...field("pin")} inputMode="numeric" maxLength={6} autoComplete="postal-code" /><p className="err" id="pin-err">{errors.pin}</p></div>
          </div>
          <fieldset className="pay">
            <legend>How would you like to pay?</legend>
            {["Cash on delivery", "UPI"].map((m) => (
              <label key={m}>
                <input type="radio" name="pay" value={m} checked={values.pay === m} onChange={() => setValues((s) => ({ ...s, pay: m }))} />
                <span>{m}</span>
              </label>
            ))}
          </fieldset>
          <button className="btn wide">Order on WhatsApp, {rupees(total)}</button>
          <p className="demo">Next, you’ll get a button that opens WhatsApp with your order filled in. This website doesn’t send your details anywhere.</p>
        </form>
      </div>
    </div>
  );
}
