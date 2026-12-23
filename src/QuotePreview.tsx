import { useState } from "react";

// Illustrative data only. No account, project records or sizing calculations.
export default function QuotePreview({fr, interactive = false}: {fr: boolean, interactive?: boolean}) {
  const [selected, setSelected] = useState(0);
  const rooms = fr ? ["Séjour", "Chambre", "Bureau"] : ["Living room", "Bedroom", "Office"];
  const areas = [32, 16, 12];
  const windows = [6, 3, 2];
  return <div className="quote-demo">
    <div className="quote-head"><strong>AC Config</strong><span>{fr ? "Données fictives" : "Sample data"}</span></div>
    <div className="quote-body">
      <div className="rooms">{rooms.map((room,i) => interactive ?
        <button type="button" key={room} aria-pressed={i===selected} onClick={() => setSelected(i)}>{room}</button> :
        <span key={room} className={i===0 ? "active" : ""}>{room}</span>)}</div>
      <div className="plan" aria-hidden="true">{rooms.map((room,i) =>
        <span key={room} className={selected===i ? "active" : ""}>{areas[i]} m²</span>)}</div>
    </div>
    <div className="quote-head" aria-live="polite">
      <strong>{rooms[selected]} · {areas[selected]} m²</strong>
      <span>{fr ? "Vitrage" : "Glazing"} · {windows[selected]} m²</span>
    </div>
  </div>;
}
