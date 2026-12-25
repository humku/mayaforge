"use client";
import { useRef, useState } from "react";
import { ranges, src, type Shot } from "./work";

const FIRST = 12;

export default function RangeGallery() {
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<Shot | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const { shots } = ranges[tab];
  const visible = all ? shots : shots.slice(0, FIRST);

  return (
    <>
      <div className="tabs" role="group" aria-label="Choose a product type">
        {ranges.map((r, i) => (
          <button key={r.name} aria-pressed={i === tab} onClick={() => { setTab(i); setAll(false); }}>{r.name}</button>
        ))}
      </div>
      <div className="range">
        {visible.map((s) => (
          <button key={s.id} aria-label={`Enlarge: ${s.alt}`} onClick={() => { setOpen(s); dialog.current?.showModal(); }}>
            <img src={src(s.id, true)} alt={s.alt} width={480} height={480} loading="lazy" />
          </button>
        ))}
      </div>
      {!all && shots.length > FIRST && (
        <button type="button" className="more" onClick={() => setAll(true)}>
          Show all {shots.length} designs
        </button>
      )}
      <dialog ref={dialog} aria-label="Enlarged design" onClick={() => dialog.current?.close()} onClose={() => setOpen(null)}>
        {open && <img src={src(open.id)} alt={open.alt} width={1200} height={1200} />}
        <button type="button">Close</button>
      </dialog>
    </>
  );
}
