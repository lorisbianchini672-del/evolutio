"use client";

import { useState } from "react";

export type Case = { n: string; s: number; q: string; r: string };

/** Un métier, un avis type et la réponse proposée. */
export function Cases({ list, labels }: { list: Case[]; labels: { tabs: string; review: string; reply: string } }) {
  const [i, setI] = useState(0);
  const c = list[i];
  return (
    <div className="st-cases">
      <div className="tabs" role="tablist" aria-label={labels.tabs}>
        {list.map((x, k) => (
          <button key={x.n} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            {x.n}
          </button>
        ))}
      </div>
      <div className="pair" key={i}>
        <blockquote>
          <b>{labels.review}</b>
          <span className="s" aria-label={`${c.s}/5`}>
            {"★".repeat(c.s)}
            <i>{"★".repeat(5 - c.s)}</i>
          </span>
          <p>{c.q}</p>
        </blockquote>
        <div className="rep">
          <b>{labels.reply}</b>
          <p>{c.r}</p>
        </div>
      </div>
    </div>
  );
}
