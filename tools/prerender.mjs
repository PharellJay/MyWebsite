#!/usr/bin/env node
/*
 * Writes the content of data.js into the HTML pages as plain HTML and as structured data (JSON-LD),
 * so search engines, AI crawlers and link previews that don't run JavaScript still see every project,
 * paper and case study. script.js removes the plain version and renders the full one as before.
 *
 *   node tools/prerender.mjs
 *
 * Run it after editing data.js. It only rewrites the parts between <!-- prerender:NAME --> and
 * <!-- /prerender:NAME --> markers; no dependencies, nothing to install.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://pharelljay.me/";

// data.js declares its blocks with const, so they are read back as the script's last expression
const NAMES = ["PROFILE", "PROJECTS", "PAPERS", "ABOUT", "TECH_STACK", "EDUCATION", "CONTACT", "CASE_STUDIES"];
const source = readFileSync(join(ROOT, "data.js"), "utf8");
const data = vm.runInNewContext(`${source}\n;({ ${NAMES.map((n) => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`).join(", ")} })`);
const { PROFILE = {}, PROJECTS = [], PAPERS = [], ABOUT = {}, TECH_STACK = [], EDUCATION = [], CASE_STUDIES = {} } = data;

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s) => String(s ?? "").replace(/\*/g, "");
const abs = (path) => (/^[a-z]+:/i.test(path) ? path : SITE + path.replace(/^\//, ""));
const rel = (path, prefix) => (/^([a-z]+:|\/|#)/i.test(path) ? path : prefix + path);
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const p = (text) => (text ? `<p>${esc(plain(text))}</p>` : "");
const list = (items, tag = "ul") => (items?.length ? `<${tag}>${items.map((i) => `<li>${i}</li>`).join("")}</${tag}>` : "");

function replaceBlock(html, name, content, file) {
  const re = new RegExp(`(<!-- prerender:${name} -->)[\\s\\S]*?(<!-- /prerender:${name} -->)`);
  if (!re.test(html)) throw new Error(`${file}: marker "prerender:${name}" not found`);
  return html.replace(re, `$1\n${content}\n$2`);
}

const jsonLd = (graph) =>
  `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c")}\n</script>`;

const PERSON_ID = `${SITE}#person`;
const sameAs = [PROFILE.github, PROFILE.linkedin, PROFILE.kofi].filter(Boolean);

function person() {
  const uni = EDUCATION.find((e) => e.icon === "university");
  const schools = EDUCATION.filter((e) => e.icon === "school" && e.title === "Abitur");
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    url: SITE,
    image: abs("og-image.png"),
    jobTitle: "Software Engineering Student",
    description: plain(PROFILE.tagline),
    ...(PROFILE.email ? { email: `mailto:${PROFILE.email}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Heilbronn", addressCountry: "DE" },
    ...(uni ? { affiliation: { "@type": "CollegeOrUniversity", name: uni.place, url: "https://www.hs-heilbronn.de/" } } : {}),
    ...(schools.length ? { alumniOf: schools.map((s) => ({ "@type": "EducationalOrganization", name: s.place })) } : {}),
    knowsLanguage: ["de", "en"],
    knowsAbout: ["Software Engineering", "Game Security", "Performance Optimization", "Machine Learning", "Philosophy"],
    sameAs,
  };
}

/* ---------- home page ---------- */
function homeJsonLd() {
  const projects = PROJECTS.map((pr) => ({
    "@type": "SoftwareSourceCode",
    name: pr.title,
    description: plain(pr.description),
    ...(pr.repo ? { codeRepository: pr.repo } : {}),
    url: pr.caseStudy ? abs(pr.caseStudy) : pr.demo || pr.repo,
    ...(pr.tech?.length ? { programmingLanguage: pr.tech } : {}),
    ...(pr.category ? { keywords: pr.category } : {}),
    author: { "@id": PERSON_ID },
  }));
  const papers = PAPERS.map((pa) => ({
    "@type": "CreativeWork",
    name: pa.title,
    genre: `${pa.type} (school research paper), ${pa.subject}`,
    abstract: plain(pa.abstract),
    inLanguage: "de",
    datePublished: pa.year,
    ...(pa.pdf ? { url: abs(pa.pdf), encodingFormat: "application/pdf" } : {}),
    author: { "@id": PERSON_ID },
  }));
  return jsonLd([
    { "@type": "WebSite", "@id": `${SITE}#website`, url: SITE, name: PROFILE.name, inLanguage: "en", publisher: { "@id": PERSON_ID } },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}#profilepage`,
      url: SITE,
      name: `${PROFILE.name} · Software Engineering Student`,
      isPartOf: { "@id": `${SITE}#website` },
      mainEntity: { "@id": PERSON_ID },
      hasPart: [...projects, ...papers],
    },
    person(),
  ]);
}

// Coursework at Hochschule Heilbronn (coursework: true) has its own section on the home page
function projectItems(list) {
  return list.map((pr) => {
    const links = [
      pr.repo && link(pr.repo, "Source code on GitHub"),
      pr.demo && link(pr.demo, pr.demoLabel || "Live demo"),
      pr.caseStudy && link(pr.caseStudy, "Read the case study"),
    ].filter(Boolean);
    return `<li><h3>${pr.repo ? link(pr.repo, pr.title) : esc(pr.title)}</h3>${pr.course ? p(pr.course) : ""}${p(pr.description)}${(pr.details || []).map(p).join("")}` +
      `${pr.tech?.length ? `<p>Built with: ${esc(pr.tech.join(", "))}</p>` : ""}${links.length ? `<p>${links.join(" · ")}</p>` : ""}</li>`;
  });
}

function homeProjects() {
  return `<ul class="static-content" data-prerender>${projectItems(PROJECTS.filter((pr) => !pr.coursework)).join("")}</ul>`;
}

function homeCoursework() {
  return `<ul class="static-content" data-prerender>${projectItems(PROJECTS.filter((pr) => pr.coursework)).join("")}</ul>`;
}

function homePapers() {
  const items = PAPERS.map((pa) =>
    `<li><h3>${pa.pdf ? link(pa.pdf, pa.title) : esc(pa.title)}</h3><p>${esc([pa.type, pa.subject, pa.year, pa.school].filter(Boolean).join(" · "))}</p>${p(pa.abstract)}</li>`);
  return `<ul class="static-content" data-prerender>${items.join("")}</ul>`;
}

function homeStack() {
  const items = TECH_STACK.map((g) => `<li><h3>${esc(g.group)}</h3><p>${esc((g.items || []).join(", "))}</p></li>`);
  return `<ul class="static-content" data-prerender>${items.join("")}</ul>`;
}

function homeEducation() {
  const items = EDUCATION.map((e) =>
    `<li><h3>${esc(e.title)}</h3><p>${esc([e.place, e.date].filter(Boolean).join(" · "))}</p>${p(e.description)}` +
    `${e.focus?.length ? `<p>Focus: ${esc(e.focus.join(", "))}</p>` : ""}</li>`);
  return `<ul class="static-content" data-prerender>${items.join("")}</ul>`;
}

function homeAbout() {
  const cards = (ABOUT.cards || []).map((c) => `<h3>${esc(c.title)}</h3>${p(c.text)}`).join("");
  return `<div class="static-content" data-prerender>${p(ABOUT.lead)}${(ABOUT.paragraphs || []).map(p).join("")}${cards}</div>`;
}

/* ---------- case study pages ---------- */
function block(b, prefix) {
  const title = b.title ? `<h4>${esc(b.title)}</h4>` : "";
  switch (b.type) {
    case "text": return title + (b.paragraphs || []).map(p).join("");
    case "stats": return title + list(b.items.map((s) => `${esc(s.value)} ${esc(s.label)}`));
    case "cards": return title + list(b.items.map((c) => `<strong>${esc(c.title)}</strong>${c.badge ? ` (${esc(c.badge)})` : ""}: ${esc(c.text)}`));
    case "quote": return title + `<blockquote><p>${b.label ? `<strong>${esc(b.label)}:</strong> ` : ""}${esc(b.text)}</p></blockquote>`;
    case "list": return title + p(b.intro) + list(b.items.map(esc), "ol");
    case "flow": return title + list(b.items.map(esc), "ol");
    case "steps": return title + list(b.items.map((s) => `<strong>${esc(s.title)}</strong>: ${esc(s.text)}`), "ol");
    case "figure": return title + `<figure><img src="${esc(rel(b.src, prefix))}" alt="${esc(b.alt)}" loading="lazy">` +
      `${b.caption ? `<figcaption>${esc(b.caption)}${b.pdf ? ` ${link(rel(b.pdf, prefix), "Open the PDF")}` : ""}</figcaption>` : ""}</figure>`;
    case "gallery": return title + p(b.caption) + list(b.items.map((it) => esc(it.alt))) + (b.pdf ? `<p>${link(rel(b.pdf, prefix), "Open the PDF")}</p>` : "");
    case "table": return title + `<table><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>` +
      `<tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    default: return "";
  }
}

function caseStudyHtml(cs, prefix) {
  const facts = cs.facts?.length ? `<dl>${cs.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "";
  const links = [cs.live && link(cs.live, cs.liveLabel || "Play it live"), cs.repo && link(cs.repo, "Source code on GitHub")].filter(Boolean);
  const back = cs.section === "coursework" ? link(`${prefix}#coursework`, "All coursework") : link(`${prefix}#projects`, "All projects");
  const phases = (cs.phases || []).map((ph) =>
    `<h2>${esc(ph.name)}${ph.when ? ` <small>(${esc(ph.when)})</small>` : ""}</h2>${p(ph.lead)}${(ph.blocks || []).map((b) => block(b, prefix)).join("")}`).join("");
  const notes = (title, items) => (items?.length ? `<h2>${esc(title)}</h2>${items.map((d) => `<h3>${esc(d.title)}</h3>${p(d.text)}`).join("")}` : "");
  return `<section class="section" data-prerender><div class="wrap static-content">` +
    `${p(cs.pitch)}${p(cs.intro)}${facts}${links.length ? `<p>${links.join(" · ")}</p>` : ""}` +
    `${cs.challenge ? `<h2>The challenge</h2>${p(cs.challenge)}` : ""}${phases}` +
    `${notes("Key decisions", cs.decisions)}${notes("What's next", cs.next)}` +
    `<p>${back}</p></div></section>`;
}

function caseStudyJsonLd(cs, path, published, modified) {
  const url = abs(path);
  return jsonLd([
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${cs.title}: ${cs.label.replace(/^Case study · /, "")} case study`,
      description: plain(cs.intro),
      url,
      mainEntityOfPage: url,
      inLanguage: "en",
      ...(cs.screenshot ? { image: abs(cs.screenshot.src) } : {}),
      datePublished: published,
      dateModified: modified,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      // What the case study is about: cs.about if given, else an educational browser game (NPC Workshop)
      about: cs.about
        ? { ...cs.about, description: plain(cs.pitch), ...(cs.repo ? { sameAs: [cs.repo] } : {}) }
        : {
          "@type": "VideoGame",
          name: cs.title,
          description: plain(cs.pitch),
          ...(cs.live ? { url: cs.live } : {}),
          gamePlatform: "Web browser",
          genre: "Educational game",
          ...(cs.repo ? { sameAs: [cs.repo] } : {}),
        },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: PROFILE.name, item: SITE },
        cs.section === "coursework"
          ? { "@type": "ListItem", position: 2, name: "Coursework", item: `${SITE}#coursework` }
          : { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}#projects` },
        { "@type": "ListItem", position: 3, name: cs.title, item: url },
      ],
    },
    { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name, url: SITE, sameAs },
  ]);
}

/* ---------- write ---------- */
function update(file, blocks) {
  const path = join(ROOT, file);
  let html = readFileSync(path, "utf8");
  for (const [name, content] of Object.entries(blocks)) html = replaceBlock(html, name, content, file);
  writeFileSync(path, html);
  console.log(`updated ${file}`);
}

update("index.html", {
  jsonld: homeJsonLd(),
  projects: homeProjects(),
  coursework: homeCoursework(),
  papers: homePapers(),
  stack: homeStack(),
  education: homeEducation(),
  about: homeAbout(),
});

const today = new Date().toISOString().slice(0, 10);
for (const pr of PROJECTS.filter((x) => x.caseStudy)) {
  const key = Object.keys(CASE_STUDIES).find((k) => pr.caseStudy.endsWith(`/${k}.html`));
  if (!key) continue;
  const file = pr.caseStudy;
  const html = readFileSync(join(ROOT, file), "utf8");
  // Keep the first publish date once it is written; dateModified follows each run
  const published = html.match(/"datePublished": "([\d-]+)"/)?.[1] || today;
  update(file, {
    jsonld: caseStudyJsonLd(CASE_STUDIES[key], file, published, today),
    "case-study": caseStudyHtml(CASE_STUDIES[key], "../"),
  });
}
