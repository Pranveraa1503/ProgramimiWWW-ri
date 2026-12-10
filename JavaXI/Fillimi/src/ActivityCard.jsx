import React from "react";

export default function ActivityCard({ activity }) {
  const { title, category, price, places } = activity;
  const full = places === 0;

  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">{category}</p>
      <p>Çmimi: {price === 0 ? "Falas" : `${price} €`}</p>
      <p className={full ? "error" : "success"}>
        {full ? "Nuk ka vende të lira" : `Vende të lira: ${places}`}
      </p>
    </article>
  );
}