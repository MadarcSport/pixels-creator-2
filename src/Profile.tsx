import { useState } from "react";
import { cases } from "./cases";

const asset = "v1798049023/Professional_Portrait_with_Soft_Grey_Background_1_htljtm.png";
const portrait = (size: number, badge: boolean) =>
  "https://res.cloudinary.com/db7i9febj/image/upload/f_auto,q_auto,c_fill,g_face,w_" +
  size + ",h_" + (badge ? size : Math.round(size * 1.15)) + "/" + asset;

export function Portrait({ badge = false }: { badge?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="portrait initials" aria-hidden="true">MT</div>;
  const size = badge ? 64 : 480;
  return <img className="portrait" src={portrait(size, badge)}
    srcSet={[size, size*2].map(n => portrait(n,badge)+" "+n+"w").join(", ")}
    sizes={badge ? "64px" : "(max-width: 520px) 90vw, 480px"}
    width={size} height={badge ? size : 552} alt={badge ? "" : "Marc Toubia"}
    loading={badge ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />;
}

export function Coverage({fr}: {fr: boolean}) {
  const links = cases.find(item => item.slug === "madarc-sport")!.links;
  return <aside className="coverage pc-row">
    <strong>{fr ? "Les verres à shot réversibles Madarc Sport dans la presse" :
      "Madarc Sport reversible shot glasses in the press"}</strong>
    {links.filter(([name]) => ["Esquire","House Beautiful"].includes(name))
      .map(([name,url]) => <a key={name} href={url}>{name} ↗</a>)}
  </aside>;
}

export function Timeline({fr}: {fr: boolean}) {
  const entries = fr ? [
    ["2012 – 2015", "Designer numérique · ENSP"],
    ["Depuis 2018", "Design produit et développement web · Pixels Creator Lab"],
    ["2024 – 2026", "Création et animation d’ateliers d’art et d’informatique pour enfants en Chine"],
  ] : [
    ["2012 – 2015", "Digital Designer · ENSP"],
    ["Since 2018", "Product design and web development · Pixels Creator Lab"],
    ["2024 – 2026", "Created and led Saturday art and computer workshops for children in China"],
  ];
  return <div className="timeline">
    <h3>{fr ? "Expérience" : "Experience"}</h3>
    {entries.map(([date,role]) => <div key={date}><small>{date}</small>{role}</div>)}
  </div>;
}
