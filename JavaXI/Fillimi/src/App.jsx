import React, { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./ActivityCard.jsx";
import FilterBar from "./FilterBar.jsx";

export default function App() {
  const [search, setSearch] = useState("");

  // Filtrimi bëhet gjatë render-it: lista e filtruar nuk ruhet në state.
  const query = search.trim().toLowerCase();
  const visible = activities.filter((activity) =>
    activity.title.toLowerCase().includes(query),
  );

  return (
    <>
      <header>
        <h1>Katalogu i aktiviteteve</h1>
      </header>
      <main>
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          resultCount={visible.length}
        />

        {visible.length === 0 ? (
          <p className="muted">Asnjë aktivitet nuk përputhet me kërkimin.</p>
        ) : (
          <div className="grid">
            {visible.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
