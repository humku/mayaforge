"use client";
import { useState } from "react";
import { listings, src } from "./work";

export default function ListingViewer() {
  const [set, setSet] = useState(0);
  const [shot, setShot] = useState(0);
  const { shots } = listings[set];
  const current = shots[shot];

  return (
    <div className="viewer">
      <div className="tabs" role="group" aria-label="Choose a product">
        {listings.map((l, i) => (
          <button key={l.name} aria-pressed={i === set} onClick={() => { setSet(i); setShot(0); }}>
            {l.name}
          </button>
        ))}
      </div>
      <div className="stage">
        <img src={src(current.id)} alt={current.alt} width={1200} height={1200} />
        <div className="stage-side">
          <div aria-live="polite">
            <p className="count">Image {shot + 1} of {shots.length}</p>
            <h3>{current.role}</h3>
            <p>{current.note}</p>
          </div>
          <div className="thumbs">
            {shots.map((s, i) => (
              <button key={s.id} aria-pressed={i === shot} aria-label={`Show ${s.role}`} onClick={() => setShot(i)}>
                <img src={src(s.id, true)} alt="" width={480} height={480} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
