import { Link } from "react-router-dom";
import { cases } from "./cases";
import { brandIdentities } from "./data/branding";
import { featuredProjects } from "./data/featuredProjects";

export default function StudyDetails({slug,fr}: {slug:string, fr:boolean}) {
  const t = (a:string,b:string) => fr ? a : b;
  const suffix = fr ? "?lang=fr" : "?lang=en";
  const current = cases.findIndex(item => item.slug === slug);
  const next = cases[(current+1)%cases.length];
  const brand = brandIdentities.find(item => item.id === "madarc-sport")!;
  const quantum = featuredProjects.find(item => item.title === "Quantum Pulse")!;
  return <section className="pc-detail">
    {slug==="capsule-organizer" && <>
      <h2>{t("Alléger la scène 3D","A lighter 3D scene")}</h2>
      <p>{t("J’ai concentré la réduction du maillage sur les tasses. Les tiroirs restent des objets indépendants pour que chaque clic anime le bon élément.",
        "I reduced the mesh density of the cups and kept the drawers separate so a click moves only the selected drawer.")}</p>
      <table><thead><tr><th>GLB</th><th>{t("Avant","Before")}</th><th>{t("Après","After")}</th></tr></thead>
        <tbody>{[
          [t("Poids","File size"),t("9,36 Mo","9.36 MB"),t("5,07 Mo","5.07 MB")],
          [t("Sommets","Vertices"),169374,51574],
          ["Triangles",305079,78777],
          [t("Appels de dessin","Draw calls"),19,11]
        ].map(([label,a,b]) => <tr key={label}><th scope="row">{label}</th>
          {[a,b].map(n => <td key={n}>{n.toLocaleString(fr?"fr-FR":"en-US")}</td>)}</tr>)}</tbody>
      </table>
    </>}
    {slug==="ac-config" && <>
      <h2>{t("Du relevé au devis","From site visit to quote")}</h2>
      <div className="pc-steps">
        {[t("Renseigner le bâtiment","Record the building"),t("Configurer chaque pièce","Configure each room"),t("Reprendre et exporter","Resume and export")].map((step,i) =>
          <div key={step}><small>0{i+1}</small><strong>{step}</strong>
            <p>{[
              t("L’année de construction et les rénovations servent de point de départ. Le commercial peut préciser les caractéristiques mesurées.","The build year and renovations provide a starting point. The salesperson can override assumptions with measured values."),
              t("Chaque pièce garde ses surfaces exposées et son vitrage. Une valeur inconnue reste distincte d’une mesure égale à zéro.","Each room retains its exposed surfaces and glazing. An unknown value stays distinct from a measured zero."),
              t("Une fois reconnecté, le commercial retrouve les pièces du brouillon et les regroupe dans un même PDF.","After signing back in, the salesperson can reopen the saved rooms and include them in a single PDF.")
            ][i]}</p>
          </div>)}
      </div>
    </>}
    {slug==="madarc-sport" && <>
      <h2>{t("Au-delà du verre","Beyond glassware")}</h2>
      <p>{t("Pour les décapsuleurs muraux de la même marque, j’ai travaillé la présentation du produit dans son contexte d’utilisation.","For the same brand’s wall-mounted bottle openers, I explored how to show the product in use.")}</p>
      <div className="pc-grid">{brand.productUrls.map((url,i) => <img key={url} loading="lazy" src={url} alt={t("Décapsuleur mural, vue ","Wall-mounted bottle opener, view ")+(i+1)}/>)}</div>
    </>}
    {slug==="quantum-sector" && <>
      <h2>{t("Du prototype au site","From prototype to website")}</h2>
      <div className="pc-grid"><video controls playsInline muted preload="none" poster={quantum.thumbnailUrl}
        src={quantum.previewUrl} aria-label="Quantum Pulse"/>
        <div><h3>Quantum Pulse</h3>
          <p>{t("Cette première version explore la 3D comme introduction au secteur quantique. Sur Quantum Sector, le lecteur peut ensuite approfondir une entreprise à travers ses actualités, ses cours et ses volumes.",
          "This early version explores 3D as an introduction to quantum computing. On Quantum Sector, readers can follow a company through its news, price history and trading volume.")}</p>
          <a href="https://www.quantum-sector.com/">Quantum Sector ↗</a></div>
      </div>
    </>}
    <Link className="pc-next" to={"/work/"+next.slug+suffix}>{t("Projet suivant","Next project")} · {next.name} →</Link>
  </section>;
}
