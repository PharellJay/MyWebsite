#!/usr/bin/env node
/*
 * Builds every content page from data.js, finished and in both languages, so visitors, search engines,
 * AI crawlers and link previews see the whole page before (or without) any JavaScript:
 *
 *   index.html                 English home page        de/index.html                 German home page
 *   projects/KEY.html          English case studies     de/projects/KEY.html          German case studies
 *   sitemap.xml                every page with its other-language version
 *
 * Each page gets its title, description, link-preview tags, hreflang links to its other-language version
 * and structured data (JSON-LD). The visible content comes from render.js, the same code script.js uses
 * when a visitor switches language.
 *
 *   node tools/prerender.mjs
 *
 * Run it after editing data.js or render.js. No dependencies, nothing to install.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, f), "utf8");

// Version for the browser cache: raise it when styles.css, script.js, render.js or data.js change
const V = 60;

// data.js and render.js declare their blocks with const/var: run both in one context and read them back
const NAMES = ["SITE", "PROFILE", "ABOUT", "PROJECT_GROUPS", "PROJECTS", "EDUCATION", "PAPERS", "SKILLS", "CONTACT", "CASE_STUDIES", "Render"];
const ctx = vm.createContext({});
vm.runInContext(`${read("data.js")}\n${read("render.js")}\n;globalThis.__out = { ${NAMES.join(", ")} };`, ctx);
const { SITE, PROFILE, PROJECTS, EDUCATION, PAPERS, CASE_STUDIES, Render } = ctx.__out;
const { tr, esc } = Render;

const BASE = SITE.url; // https://pharelljay.me/
const LANGS = ["en", "de"];
const LOCALE = { en: "en_US", de: "de_DE" };
const abs = (path) => (/^[a-z]+:/i.test(path) ? path : BASE + path.replace(/^\//, ""));
const plain = (s) => String(s ?? "").replace(/\*/g, "");
const today = new Date().toISOString().slice(0, 10);

// where each page lives, per language
const homePath = (lang) => (lang === "en" ? "" : "de/");
const casePath = (key, lang) => `${lang === "en" ? "" : "de/"}projects/${key}.html`;
const caseKeys = PROJECTS.filter((p) => p.caseStudy).map((p) => p.caseStudy.match(/projects\/(.+)\.html$/)?.[1]).filter((k) => k && CASE_STUDIES[k]);

/* ---------- structured data ---------- */
const PERSON_ID = `${BASE}#person`;
const sameAs = [PROFILE.github, PROFILE.linkedin, PROFILE.kofi].filter(Boolean);
const jsonLd = (graph) =>
  `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c")}\n</script>`;

function person(lang) {
  const uni = EDUCATION.find((e) => e.type === "university");
  const school = EDUCATION.find((e) => e.type === "school");
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    url: BASE,
    image: abs("og-image.png"),
    jobTitle: lang === "de" ? "Software-Engineering-Student" : "Software Engineering Student",
    description: tr(PROFILE.role, lang),
    ...(PROFILE.email ? { email: `mailto:${PROFILE.email}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: PROFILE.location, addressCountry: "DE" },
    ...(uni ? { affiliation: { "@type": "CollegeOrUniversity", name: tr(uni.at, lang), url: "https://www.hs-heilbronn.de/" } } : {}),
    ...(school ? { alumniOf: [{ "@type": "EducationalOrganization", name: tr(school.at, lang) }] } : {}),
    knowsLanguage: ["de", "en"],
    knowsAbout: ["Software Engineering", "Game Security", "Machine Learning", "Emulation", "Team Leadership", "Philosophy"],
    sameAs,
  };
}

function homeJsonLd(lang) {
  const url = abs(homePath(lang));
  const projects = PROJECTS.map((p) => ({
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: tr(p.plain || p.short, lang),
    ...(p.repo ? { codeRepository: p.repo } : {}),
    url: p.caseStudy ? abs(casePath(p.caseStudy.match(/projects\/(.+)\.html$/)[1], lang)) : p.demo || p.repo,
    ...(p.tech?.length ? { programmingLanguage: p.tech } : {}),
    author: { "@id": PERSON_ID },
  }));
  const papers = PAPERS.map((pa) => ({
    "@type": "CreativeWork",
    name: pa.title,
    genre: `${pa.type}, ${tr(pa.subject, lang)}`,
    abstract: tr(pa.abstract, lang),
    inLanguage: "de",
    datePublished: pa.year,
    ...(pa.pdf ? { url: abs(pa.pdf), encodingFormat: "application/pdf" } : {}),
    author: { "@id": PERSON_ID },
  }));
  return jsonLd([
    { "@type": "WebSite", "@id": `${BASE}#website`, url: BASE, name: PROFILE.name, inLanguage: ["en", "de"], publisher: { "@id": PERSON_ID } },
    {
      "@type": "ProfilePage",
      "@id": `${url}#profilepage`,
      url,
      name: tr(SITE.title, lang),
      inLanguage: lang,
      isPartOf: { "@id": `${BASE}#website` },
      mainEntity: { "@id": PERSON_ID },
      hasPart: [...projects, ...papers],
    },
    person(lang),
  ]);
}

function caseJsonLd(key, lang, published) {
  const cs = CASE_STUDIES[key];
  const url = abs(casePath(key, lang));
  const home = abs(homePath(lang));
  const coursework = cs.section === "coursework";
  return jsonLd([
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: tr(cs.seo?.headline || cs.title, lang),
      description: tr(cs.seo?.description || cs.intro, lang),
      url,
      mainEntityOfPage: url,
      inLanguage: lang,
      image: abs(cs.screenshot?.src || cs.seo?.ogImage || "og-image.png"),
      datePublished: published,
      dateModified: today,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      // what the case study is about: cs.about if given, else an educational browser game (NPC Workshop)
      about: cs.about
        ? { ...cs.about, description: tr(cs.pitch, lang), ...(cs.repo ? { sameAs: [cs.repo] } : {}) }
        : {
          "@type": "VideoGame",
          name: tr(cs.title, lang),
          description: tr(cs.pitch, lang),
          ...(cs.live ? { url: cs.live } : {}),
          gamePlatform: "Web browser",
          genre: "Educational game",
          ...(cs.repo ? { sameAs: [cs.repo] } : {}),
        },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: PROFILE.name, item: home },
        { "@type": "ListItem", position: 2, name: tr(Render.UI.nav[coursework ? "coursework" : "work"], lang), item: `${home}#${coursework ? "coursework" : "work"}` },
        { "@type": "ListItem", position: 3, name: tr(cs.short || cs.title, lang), item: url },
      ],
    },
    { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name, url: BASE, sameAs },
  ]);
}

/* ---------- page frame ---------- */
function page({ lang, path, other, root, title, description, ogType, ogTitle, ogDescription, ogImage, ogImageAlt, ogImageSize, jsonld, bodyAttrs, content }) {
  const url = abs(path);
  const alt = { [lang]: url, [lang === "en" ? "de" : "en"]: abs(other) };
  const img = ogImage || { src: "og-image.png", width: 1200, height: 630 };
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Generated from data.js by tools/prerender.mjs; edit data.js (content) or render.js (markup), not this file. -->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(PROFILE.name)}">
  <!-- The one official address of this page, and its version in the other language -->
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${alt.en}">
  <link rel="alternate" hreflang="de" href="${alt.de}">
  <link rel="alternate" hreflang="x-default" href="${alt.en}">
  <!-- Link previews (LinkedIn, WhatsApp, ...) -->
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="${esc(PROFILE.name)}">
  <meta property="og:locale" content="${LOCALE[lang]}">
  <meta property="og:locale:alternate" content="${LOCALE[lang === "en" ? "de" : "en"]}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(ogDescription)}">
  <meta property="og:image" content="${abs(img.src)}">
  <meta property="og:image:width" content="${img.width}">
  <meta property="og:image:height" content="${img.height}">
  <meta property="og:image:alt" content="${esc(ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${root}favicon.ico" sizes="48x48">
  <link rel="apple-touch-icon" href="${root}apple-touch-icon.png">
  <meta name="theme-color" content="#0b0b0e">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${root}styles.css?v=${V}">
  <!-- Structured data for search engines: who this is, the projects and papers, or the case study -->
  ${jsonld}
</head>
<body${bodyAttrs}>
<div id="app">
${content}
</div>
<script src="${root}data.js?v=${V}" defer></script>
<script src="${root}render.js?v=${V}" defer></script>
<script src="${root}script.js?v=${V}" defer></script>
</body>
</html>
`;
}

function write(file, html) {
  const path = join(ROOT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
  console.log(`wrote ${file}`);
}

/* ---------- home pages ---------- */
for (const lang of LANGS) {
  const path = homePath(lang);
  const root = lang === "en" ? "" : "../";
  write(`${path}index.html`, page({
    lang, path, other: homePath(lang === "en" ? "de" : "en"), root,
    title: tr(SITE.title, lang),
    description: tr(SITE.description, lang),
    ogType: "website",
    ogTitle: lang === "de" ? `${PROFILE.name} · Software-Engineering-Student` : `${PROFILE.name} · Software Engineering student`,
    ogDescription: tr(SITE.ogDescription, lang),
    ogImageAlt: lang === "de" ? `${PROFILE.name}, Software-Engineering-Student` : `${PROFILE.name}, Software Engineering student`,
    jsonld: homeJsonLd(lang),
    bodyAttrs: root ? ` data-root="${root}"` : "",
    content: Render.home(lang, root),
  }));
}

/* ---------- case studies ---------- */
for (const key of caseKeys) {
  const cs = CASE_STUDIES[key];
  for (const lang of LANGS) {
    const path = casePath(key, lang);
    const root = lang === "en" ? "../" : "../../";
    // keep the first publish date once it is written; dateModified follows each run
    const existing = existsSync(join(ROOT, path)) ? read(path) : existsSync(join(ROOT, casePath(key, "en"))) ? read(casePath(key, "en")) : "";
    const published = existing.match(/"datePublished": "([\d-]+)"/)?.[1] || today;
    const og = cs.seo?.ogImage ? { src: cs.seo.ogImage, width: 1200, height: 630 } : null;
    write(path, page({
      lang, path, other: casePath(key, lang === "en" ? "de" : "en"), root,
      title: Render.title(key, lang),
      description: tr(cs.seo?.description || cs.pitch, lang),
      ogType: "article",
      ogTitle: tr(cs.seo?.ogTitle || cs.title, lang),
      ogDescription: tr(cs.seo?.ogDescription || cs.pitch, lang),
      ogImage: og,
      ogImageAlt: og ? tr(cs.seo.ogImageAlt, lang) : (lang === "de" ? `${PROFILE.name}, Software-Engineering-Student` : `${PROFILE.name}, Software Engineering student`),
      jsonld: caseJsonLd(key, lang, published),
      bodyAttrs: ` class="case" data-case-study="${key}" data-root="${root}" data-home="../"`,
      content: Render.caseStudy(key, lang, root, "../"),
    }));
  }
}

/* ---------- sitemap ---------- */
const entry = (path, other, image) => {
  const [en, de] = path.startsWith("de/") ? [other, path] : [path, other];
  return `  <url>
    <loc>${abs(path)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${abs(de)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(en)}"/>${image ? `\n    <image:image><image:loc>${abs(image)}</image:loc></image:image>` : ""}
  </url>`;
};
const urls = [];
for (const lang of LANGS) urls.push(entry(homePath(lang), homePath(lang === "en" ? "de" : "en")));
for (const key of caseKeys) for (const lang of LANGS) urls.push(entry(casePath(key, lang), casePath(key, lang === "en" ? "de" : "en"), CASE_STUDIES[key].screenshot?.src));
const paperUrls = PAPERS.filter((pa) => pa.pdf).map((pa) => `  <url>\n    <loc>${abs(pa.pdf)}</loc>\n  </url>`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...urls, ...paperUrls].join("\n")}
</urlset>
`);
