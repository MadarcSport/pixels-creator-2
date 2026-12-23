import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cases } from "./src/cases";
import { sections } from "./src/sections";

const escapeHtml = (value:string) => value.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");

export default defineConfig({
  plugins: [react(), {
    name: "portfolio-link-previews",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const entry = bundle["index.html"];
        if (!entry || entry.type !== "asset") return;
        const template = typeof entry.source === "string" ? entry.source : Buffer.from(entry.source).toString("utf8");
        const pages = [
          ...cases.map(item => ({
            path: "work/" + item.slug,
            name: item.name, description: item.en.summary,
            image: item.image || undefined,
          })),
          ...Object.entries(sections).map(([url,names]) => ({
            path: url.slice(1), name: names[1],
            description: names[1] + " · Marc Toubia, Product Builder & Creative Developer in France.",
            image: undefined,
          })),
        ];
        for (const page of pages) {
          const title = escapeHtml(page.name + " | Marc Toubia · Pixels Creator");
          const description = escapeHtml(page.description);
          let html = template.replace(/<title>.*?<\/title>/, "<title>"+title+"</title>")
            .replace(/(property="og:title" content=")[^"]*/, "$1"+title)
            .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, "$1"+description);
          if (page.image) html = html.replace(/(property="og:image" content=")[^"]*/, "$1"+escapeHtml(page.image));
          this.emitFile({ type:"asset", fileName:page.path+"/index.html", source:html });
        }
      }
    }
  }],
});
