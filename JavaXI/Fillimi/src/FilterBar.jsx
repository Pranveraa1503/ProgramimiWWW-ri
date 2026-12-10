import React from "react";

// Input i kontrolluar: vlera vjen nga prindi (App) dhe çdo ndryshim i dërgohet
// prindit përmes onSearchChange. FilterBar nuk mban gjendje vetë.
export default function FilterBar({ search, onSearchChange, resultCount }) {
  return (
    <div className="controls" role="search">
      <label htmlFor="search">
        Kërko aktivitet{" "}
        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="p.sh. poster"
        />
      </label>
      <output aria-live="polite">Rezultate: {resultCount}</output>
    </div>
  );
}