import React, { useState } from "react";
import { items } from "./data.js";
import { isValid, finalPrice } from "./logic.js";

function Card({ item, quantity }) {
  const price = finalPrice(item, quantity);
  const valid = isValid(item.title);
  return <div className="card">
    <h2>{item.title}</h2>
    <p>Sasia: {item.amount}</p>
    <p>Çmimi për njësi: {price}</p>
    <p>{valid ? "E vlefshme" : "E pavlefshme"}</p>
  </div>;
}


export default function App() {
  const [quantity, setQuantity] = useState(1);

  return <main>
    <h1>Kalkulatori i zbritjeve</h1>
    <label>Sasia <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" step="any" /></label>

    <div className="grid">
      {items.map((item) => <Card key={item.id} item={item} quantity={quantity} />)}
    </div>
  </main>;
}

