import { defineConfig, loadEnv, createServer, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const SITE_URL = "https://www.renovivo.bg";

async function fetchPosts(env: Record<string,string>) {
  const url=env.VITE_SUPABASE_URL, key=env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [];
  try {
    const response=await fetch(
      url+"/rest/v1/blog_posts?select=slug,title,excerpt,content,category,featured_image,created_at,updated_at,meta_title,meta_description&is_published=eq.true&order=created_at.desc",
      {headers:{apikey:key, Authorization:"Bearer "+key},signal:AbortSignal.timeout(6000)}
    );
    if (!response.ok) throw Error("CMS unavailable");
    const rows:Record<string,string>[] = await response.json();
    return rows.filter(r=>/^[a-z0-9-]+$/.test(r.slug||"") && r.title && r.content).map(r=>({
      ...r,excerpt:r.excerpt||r.title,image_url:/^(https:\/\/[^/]+\/|\/[^/])/.test(r.featured_image||"")?r.featured_image:"/edition/sofia.webp"
    }));
  } catch {
    console.warn("Using bundled journal entries only");
    return [];
  }
}

function publication(buildEnv: Record<string,string>): Plugin {
  return {
    name:"renovivo-static",
    apply:"build",
    async closeBundle(){
      const posts=await fetchPosts(buildEnv);
      const shell=fs.readFileSync("dist/index.html","utf8");
      fs.writeFileSync("dist/_app.html",shell.replace(/<meta name="robots"[^>]+>/g,"").replace("<head>",'<head><meta name="robots" content="noindex,nofollow">'));
      // vite build runs with NODE_ENV=production, whereas the embedded dev
      // SSR loader emits jsxDEV; keep React JSX runtime consistent temporarily.
      const previousNodeEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = "development";
      const server = await createServer({
        configFile: false,
        // The middleware SSR compiler uses esbuild production JSX runtime.
        // SWC's serve-time transform otherwise emits jsxDEV into this build hook.
        plugins: [],
        esbuild: { jsx: "automatic", jsxDev: false, jsxImportSource: "react" },
        resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
        server: { middlewareMode: true, hmr: false },
        appType: "custom",
        mode: "production",
        ssr: { noExternal: ["react-helmet-async"] },
        // SSR runs with configFile:false: explicitly pass public VITE_ settings.
        // The harmless fallback is only for build-time rendering, never client JS.
        define: {
          "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(buildEnv.VITE_SUPABASE_URL || "https://prerender.invalid"),
          "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(buildEnv.VITE_SUPABASE_PUBLISHABLE_KEY || "prerender-only"),
        },
      });
      try {
        const { renderEdition, renderCalculatorPreview }=await server.ssrLoadModule("/edition/site.tsx");
        const pages:Map<string,string>=renderEdition(posts);
        const entries=[];
        for (const [slug,html] of pages) {
          const folder=path.join("dist",slug);
          const canonical=SITE_URL+"/"+slug;
          if (!html.includes('rel="canonical" href="'+canonical+'"') || !html.includes("<h1")) throw Error("Missing metadata "+slug);
          fs.mkdirSync(folder,{recursive:true});
          fs.writeFileSync(path.join(folder,"index.html"),html);
          entries.push("  <url><loc>"+canonical+"</loc></url>");
        }
        // New pricing concept: preview deployments only, until the owner approves it.
        if (process.env.VERCEL_ENV !== "production") {
          fs.mkdirSync("dist/kalkulator",{recursive:true});
          fs.writeFileSync("dist/kalkulator/index.html",renderCalculatorPreview());
        }
        entries.push("  <url><loc>"+SITE_URL+"/konsultacia</loc></url>");
        fs.writeFileSync("dist/sitemap.xml",['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...entries,'</urlset>',''].join("\n"));
        fs.writeFileSync("dist/404.html",'<!doctype html><html lang="bg"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Страницата липсва | Renovivo</title><link rel="stylesheet" href="/edition/site.css"><main class="head"><h1>Страницата липсва</h1><p><a href="/">Начало</a> · <a href="/services">Услуги</a> · <a href="/contact">Контакти</a></p></main></html>');
        console.log("Generated "+pages.size+" pages");
      } finally {
        await server.close();
        process.env.NODE_ENV = previousNodeEnv;
      }
    },
  };
}

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    build: {
      rollupOptions: {
        input: {portal:path.resolve("edition/portal.js"),explore:path.resolve("edition/explore.js"),walk:path.resolve("edition/walk.js"),calculator:path.resolve("edition/calculator.js"),index: path.resolve("index.html"), inquiry:path.resolve("edition/inquiry.js"), "offer-inquiry":path.resolve("edition/offer-inquiry.js"), tour: path.resolve("edition/tour.js")},
        output: {entryFileNames: chunk => ["tour","inquiry","offer-inquiry","walk","portal","explore","calculator"].includes(chunk.name) ? "edition/[name].js" : "assets/[name]-[hash].js"},
      }
    },
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      mode === "production" && publication(env),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
