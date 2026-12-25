"use client";
import { useState, type FormEvent } from "react";
import { ranges, whatsapp } from "./work";

const products = [...ranges.map((r) => r.name), "Something else"];
const clamp = (v: string, max: number) => Math.min(max, Math.max(1, Math.floor(Number(v)) || 1));

export default function BriefForm() {
  const [product, setProduct] = useState(products[0]);
  const [designs, setDesigns] = useState("20");
  const [images, setImages] = useState("7");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const d = clamp(designs, 5000);
  const n = clamp(images, 9);
  const batch = `${product}: ${d} ${d === 1 ? "design" : "designs"} × ${n} ${n === 1 ? "image" : "images"} = ${d * n} files`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
          service: batch,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form sent" role="status">
        <h3>Your brief is in</h3>
        <p>{batch}. We will reply by email. If it is urgent, <a href={whatsapp}>message us on WhatsApp</a>.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="batch">
        <label htmlFor="product">Product
          <select id="product" value={product} onChange={(e) => setProduct(e.target.value)}>
            {products.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label htmlFor="designs">Designs
          <input id="designs" type="number" inputMode="numeric" min={1} max={5000} value={designs}
            onChange={(e) => setDesigns(e.target.value)} onBlur={() => setDesigns(String(d))} />
        </label>
        <label htmlFor="images">Images per design
          <input id="images" type="number" inputMode="numeric" min={1} max={9} value={images}
            onChange={(e) => setImages(e.target.value)} onBlur={() => setImages(String(n))} />
        </label>
        <output htmlFor="designs images"><b>{(d * n).toLocaleString("en-US")}</b> finished {d * n === 1 ? "image" : "images"}</output>
      </div>
      <label htmlFor="name">Name<input id="name" name="name" autoComplete="name" required maxLength={120} /></label>
      <label htmlFor="email">Work email<input id="email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label htmlFor="message" className="wide">Your brand and what you need
        <textarea id="message" name="message" rows={4} required maxLength={4000} placeholder="Store link, niche, deadline, anything we should match" />
      </label>
      <div className="wide send">
        <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send brief"}</button>
        {status === "error" && (
          <p role="alert">That didn&apos;t send. Try again, or <a href={whatsapp}>send it on WhatsApp</a>.</p>
        )}
      </div>
    </form>
  );
}
