import { featuredProjects } from "./data/featuredProjects";

const capsule = featuredProjects.find(item => item.title === "Capsule Organizer")!;
export const cases = [
  {
    slug: "madarc-sport", name: "Madarc Sport", skills: "Cinema 4D · Sourcing · Amazon FBA",
    image: "https://m.media-amazon.com/images/I/71mWRpiZ1VL._AC_SL1000_.jpg",
    fr: {
      field: "Produit physique", status: "Commercialisé aux États-Unis",
      summary: "Du premier croquis à la vente de verres de sport sur Amazon US.",
      challenge: "Comment faire reconnaître un ballon de football américain dans un verre, même lorsque celui-ci est vide ?",
      approach: "J’ai intégré le relief du ballon à la paroi intérieure. En Chine, j’ai travaillé avec les fabricants sur les échantillons, puis préparé les visuels de vente pour montrer le relief sous plusieurs angles.",
      outcome: "J’ai lancé la gamme sur Amazon US via FBA. Esquire et House Beautiful ont sélectionné les verres à shot réversibles de la marque dans leurs guides cadeaux et décoration.",
    },
    en: {
      field: "Physical product", status: "Launched in the US",
      summary: "Taking sports glassware from a first sketch to Amazon US.",
      challenge: "How do you make an American football recognizable inside a drinking glass, even when the glass is empty?",
      approach: "I built the shape into the inner wall. In China, I worked with manufacturers on samples, then created listing visuals that show the relief from several angles.",
      outcome: "I launched the range on Amazon US through FBA. Esquire and House Beautiful featured the brand’s reversible shot glasses in their gift and décor guides.",
    },
    links: [["Amazon US", "https://www.amazon.com/dp/B0CDVDPFF6"], ["Esquire", "https://www.esquire.com/lifestyle/g45754348/football-gifts/"], ["House Beautiful", "https://www.housebeautiful.com/shopping/g46424034/best-super-bowl-football-decorations/"], ["E-commerce", "/ecommerce"]],
  },
  {
    slug: "ac-config", name: "AC Config", skills: "Next.js · TypeScript · Supabase",
    image: "",
    fr: {
      field: "Application B2B", status: "En développement",
      summary: "Préparer un devis de climatisation pièce par pièce et le reprendre après une visite.",
      challenge: "Un commercial peut quitter le chantier avant d’avoir toutes les informations. Comment éviter de ressaisir les données de chaque pièce ?",
      approach: "J’ai séparé les informations client, la configuration des pièces et l’export. Avec Supabase, j’ai relié les brouillons au compte du commercial pour retrouver un dossier après reconnexion.",
      outcome: "Le prototype permet de rouvrir un brouillon et de générer un seul PDF pour toutes les pièces. J’ai vérifié ce parcours en me déconnectant entre la saisie et l’export.",
    },
    en: {
      field: "B2B software", status: "In development",
      summary: "Building an air conditioning quote room by room and resuming it after a site visit.",
      challenge: "A salesperson may leave a site before all the details are available. How can they finish a quote without entering every room again?",
      approach: "I split the workflow into customer details, room configuration and export. I used Supabase to connect saved drafts to the salesperson’s account across sessions.",
      outcome: "The prototype reopens a draft and generates one PDF covering every room. I checked the workflow by signing out between entry and export.",
    },
    links: [["GitHub", "https://github.com/MadarcSport/ac_config_2/tree/config_2"]],
  },
  {
    slug: "capsule-organizer", name: "Capsule Organizer", skills: "Cinema 4D · React Three Fiber · Three.js",
    image: capsule.thumbnailUrl, video: capsule.previewUrl,
    fr: {
      field: "Configurateur 3D", status: "Prototype interactif",
      summary: "Choisir une finition et ouvrir les tiroirs directement dans la fiche produit.",
      challenge: "Une photo de face cache les tiroirs latéraux. Comment montrer leur fonctionnement tout en gardant un modèle assez léger pour le Web ?",
      approach: "J’ai modélisé le rangement dans Cinema 4D, simplifié la géométrie des tasses et séparé les tiroirs pour les animer au clic. Le choix de couleur agit uniquement sur la coque.",
      outcome: "Le fichier 3D est passé de 9,36 à 5,07 Mo. La fiche de démonstration permet de tourner le produit et d’essayer quatre finitions.",
    },
    en: {
      field: "3D configurator", status: "Interactive prototype",
      summary: "Choosing a finish and opening the drawers directly on the product page.",
      challenge: "A front view hides the side drawers. How could I show how they work and still keep the model light enough for the web?",
      approach: "I modelled the organizer in Cinema 4D, simplified the cup geometry and separated the drawers for click interactions. The finish selector changes only the outer shell.",
      outcome: "I reduced the 3D file from 9.36 to 5.07 MB. Visitors can rotate the organizer and try four finishes in the demo storefront.",
    },
    links: [["Demo", capsule.url], ["GitHub", capsule.githubUrl!]],
  },
  {
    slug: "quantum-sector", name: "Quantum Sector", skills: "Figma · React · TypeScript",
    image: "https://res.cloudinary.com/db7i9febj/image/upload/v1797457448/quantumFigma_rjbysz.png",
    fr: {
      field: "UX/UI et données", status: "En ligne",
      summary: "Relier les actualités du secteur quantique aux entreprises et à leurs données boursières.",
      challenge: "Comment permettre au lecteur de passer d’une actualité à l’évolution d’une entreprise sans surcharger l’écran mobile ?",
      approach: "J’ai commencé par une maquette mobile dans Figma sous le nom Quantum Pulse. J’ai réservé la page d’accueil à la découverte et déplacé les graphiques détaillés vers les pages dédiées.",
      outcome: "J’ai publié Quantum Sector, qui rassemble articles, profils d’entreprises et graphiques de prix et de volumes.",
    },
    en: {
      field: "UX/UI and data", status: "Live",
      summary: "Connecting quantum industry news with company profiles and market data.",
      challenge: "How can readers go from a news story to a company’s performance without crowding the mobile screen?",
      approach: "I started with a mobile layout in Figma under the name Quantum Pulse. I kept discovery on the homepage and moved detailed charts into dedicated views.",
      outcome: "I launched Quantum Sector with articles, company profiles and charts showing price and trading volume.",
    },
    links: [["Quantum Sector", "https://www.quantum-sector.com/"], ["Figma", "/figma"]],
  },
];
