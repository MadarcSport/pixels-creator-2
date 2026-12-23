import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { sections } from "./sections";
import { featuredProjects } from "./data/featuredProjects";
import { ecommerceProducts } from "./data/ecommerceProducts";
import { brandIdentities } from "./data/branding";
import { artCreations } from "./data/artCreations";

const Board = lazy(() => import("../app/components/HeroThreeCanvas"));
const Surface = lazy(() => import("./components/Scene3d_3").then(m => ({ default: m.Scene3d_3 })));
const Cube = lazy(() => import("./components/Scene3D_2").then(m => ({ default: m.Scene3D_2 })));

const figmaProjects = [
  {
    id: "quantum-pulse",
    title: "Quantum Pulse",
    category: "Mobile homepage design",
    description:
      "A mobile homepage concept for exploring quantum computing companies and previewing featured stocks.",
    liveUrl: "https://www.quantum-sector.com/",
    designUrl:
      "https://www.figma.com/design/FKTSHAMmZzoj1614NKLwui/Quantum-Pulse-%E2%80%94-Homepage?node-id=0-1&t=GTeAg7sMOV8lzaxj-1",
    mockup: {
      src: "https://res.cloudinary.com/db7i9febj/image/upload/v1797457448/quantumFigma_rjbysz.png",
      alt: "Phone mockup showing the Quantum Computing homepage and a featured stock card",
      width: 1417,
      height: 1063,
    },
  },
  {
    id: "pulsius-store",
    title: "Pulsius Store",
    category: "Mobile storefront design",
    description:
      "A mobile storefront concept for Pulsius beverages, pairing a bold campaign with colorful product imagery.",
    liveUrl: "https://pulsiusstore.vercel.app/",
    designUrl:
      "https://www.figma.com/design/FTML7YoDg4CgpHYQZLmiUi/Pulsius-Store?t=lam6jga74lAxsX3l-1",
    mockup: {
      src: "https://res.cloudinary.com/db7i9febj/image/upload/v1797457692/pulsiusFigma_wxqibd.png",
      alt: "Phone mockup showing the Pulsius storefront with a Reboot Yourself banner and a featured beverage",
      width: 1417,
      height: 1063,
    },
  },
];

class SceneBoundary extends Component<{fr:boolean, children:ReactNode}> {
  state = {failed:false};
  static getDerivedStateFromError() { return {failed:true}; }
  render() {
    return this.state.failed ? <p role="status">{this.props.fr ?
      "Aperçu 3D indisponible. Les vidéos restent accessibles dans la galerie Three.js." :
      "3D preview unavailable. Videos are available in the Three.js gallery."}</p> : this.props.children;
  }
}

export default function Gallery({route,fr}: {route:string,fr:boolean}) {
  const t = (a:string,b:string) => fr ? a : b;
  const [scene,setScene] = useState(-1);
  const suffix = fr ? "?lang=fr" : "?lang=en";
  const art = artCreations[0];
  const scenes = [t("Matières","Materials"),t("Carte mère","Motherboard"),t("Cube texturé","Textured cube")];
  const products = fr ? ["Verres de sport","Verre football américain","Verre baseball","Porte-papier moto","Collection baseball"] :
    ["Sports glassware","Football glass","Baseball glass","Motorcycle paper holder","Baseball collection"];
  return <>
    <nav className="pc-row gallery-links" aria-label={t("Galeries","Galleries")}>
      {Object.entries(sections).filter(([url]) => url!==route).map(([url,names]) =>
        <Link key={url} to={url+suffix}>{names[fr?0:1]} ↗</Link>)}
    </nav>
    {route==="/lab" && <>
      <p>{t("Choisissez une scène pour lancer la 3D. Cliquez à nouveau pour l’arrêter.","Choose a scene to start the 3D preview. Select it again to stop.")}</p>
      <div className="pc-row">{scenes.map((name,i) =>
        <button key={i} aria-pressed={i===scene} onClick={() => setScene(i===scene ? -1 : i)}>{name}</button>)}</div>
      {scene>=0 && <SceneBoundary key={scene} fr={fr}>
        <Suspense fallback={<p role="status">{t("Chargement…","Loading…")}</p>}>
          {scene===0 ? <Surface fr={fr}/> : <div className="pc-canvas">
            {scene===1 ? <Board fr={fr}/> : <Cube/>}
          </div>}
        </Suspense>
      </SceneBoundary>}
      <div className="pc-grid pc-detail">
        <img src={art.imageUrl} alt={t("Réfrigérateur Roundy aux angles arrondis",art.imageAlt)}/>
        <div><small>{t("Étude de forme","Form study")}</small><h3>Roundy</h3>
          <p>{t("J’ai repensé la silhouette d’un réfrigérateur en remplaçant ses arêtes par des courbes continues.",art.description)}</p>
          <a target="_blank" rel="noopener noreferrer" title={t("Ouvre un nouvel onglet", "Opens in a new tab")} href={"https://www.youtube.com/watch?v="+art.youtubeId}>{t("Voir la vidéo","Watch video")} ↗</a>
          <p><a target="_blank" rel="noopener noreferrer" title={t("Ouvre un nouvel onglet", "Opens in a new tab")} href="https://www.youtube.com/watch?v=vPJeupeIjw4">{t("Mon journal vidéo","My video diary")} ↗</a></p>
        </div>
      </div>
    </>}
    {route==="/threejs" && <div className="pc-grid">
      {featuredProjects.map((item,i) => <article key={item.title}>
        <video playsInline controls muted preload="none" src={item.previewUrl} poster={item.thumbnailUrl} aria-label={item.title}/>
        <h3>{item.title}</h3>
        <p>{(fr ? ["Une scène en 3D pour découvrir le calcul quantique.","Tournez le rangement et testez les finitions.","Explorez les textures d’un mur en temps réel.","Étude des normales, de la rugosité et des effets de shader."] :
          ["An interactive introduction to quantum computing.","Rotate the organizer and try different finishes.","Explore a wall’s surface textures in real time.","A study of normal maps, roughness and shader effects."])[i]}</p>
        <div className="pc-row"><a href={item.url}>{t("Essayer","Live demo")} ↗</a>
        {item.githubUrl && <a href={item.githubUrl}>GitHub ↗</a>}</div>
      </article>)}
      <a target="_blank" rel="noopener noreferrer" title={t("Ouvre un nouvel onglet", "Opens in a new tab")} href="https://www.youtube.com/watch?v=PgBqj90q0TA">Quantum Pulse · {t("Réalisation","Making of")} ↗</a>
    </div>}
    {route==="/figma" && <div className="pc-grid">
      {figmaProjects.map((item,i) => <article key={item.id}>
        <img {...item.mockup} alt={fr ? "Maquette mobile · "+item.title : item.mockup.alt}/>
        <h3>{item.title}</h3><p>{fr ? [
          "Une page mobile pour découvrir les entreprises du secteur quantique et suivre leurs cours.",
          "Une boutique mobile qui associe les couleurs des boissons Pulsius aux visuels de campagne."
        ][i] : item.description}</p>
        <div className="pc-row"><a href={item.designUrl}>Figma ↗</a>
          <a href={item.liveUrl}>{t("Voir le site","Live site")} ↗</a></div>
      </article>)}
    </div>}
    {route==="/my-stack" && <div className="pc-grid">
      {[
        [t("Modélisation","Modelling"),"Cinema 4D",t("Topologie, dépliage UV et réduction du maillage.","Topology, UV unwrapping and mesh reduction."),"capsule-organizer"],
        [t("Matières","Materials"),"Substance 3D Painter · Redshift",t("Cuisson des textures et préparation des cartes PBR.","Texture baking and PBR map preparation."),"madarc-sport"],
        [t("Interfaces","Interfaces"),"Figma · React · TypeScript",t("Du prototype mobile aux graphiques interactifs.","From mobile prototype to interactive charts."),"quantum-sector"],
        ["WebGL","Three.js · React Three Fiber",t("Export GLB, interactions et animations.","GLB export, interactions and animation."),"capsule-organizer"],
        [t("Applications B2B","B2B software"),"Next.js · Supabase",t("Authentification, brouillons et devis PDF.","Authentication, drafts and PDF quotes."),"ac-config"],
        [t("Commercialisation","Product launch"),"Amazon FBA · A+",t("Fabricants, échantillons, fiches produit et distribution.","Manufacturers, samples, listings and distribution."),"madarc-sport"]
      ].map(([label,tools,detail,id],i) => <article key={label}>
        <small>0{i+1} / {label}</small><h3>{tools}</h3><p>{detail}</p>
        <Link to={"/work/"+id+suffix}>{t("Voir le projet","View project")} ↗</Link>
      </article>)}
    </div>}
    {route==="/ecommerce" && <>
      <div className="pc-row"><a target="_blank" rel="noopener noreferrer" title={t("Ouvre un nouvel onglet", "Opens in a new tab")} href="https://www.youtube.com/watch?v=g6cuu6isGGc">{t("Développement produit en Chine","Product development in China")} ↗</a>
        <Link to={"/work/madarc-sport"+suffix}>Madarc Sport ↗</Link></div>
      <div className="pc-products">{ecommerceProducts.map((item,i) =>
        <a key={item.asin} href={item.url}><img
          loading="lazy"
          referrerPolicy="no-referrer"
          src={item.imageUrl}
          alt=""
          onError={event => {
            const image = event.currentTarget;
            if (image.dataset.retried) {
              image.hidden = true;
              image.style.display = "none";
              return;
            }
            image.dataset.retried = "true";
            image.src = item.imageUrl.replace("._AC_SL1500_", "");
          }}
        />{products[i]} ↗</a>)}</div>
      <h2>{t("Identités de marque","Brand identities")}</h2>
      <div className="pc-grid">{brandIdentities.map(brand => <article key={brand.id}>
        <div className="pc-pair">{brand.productUrls.map((url,i) => <img key={url} src={url} loading="lazy" alt={brand.name+" · "+(i+1)}/>)}</div>
        <h3>{brand.name}</h3>
      </article>)}</div>
    </>}
  </>;
}
