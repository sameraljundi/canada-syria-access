// Rebuilds everything that repeats page content for search engines, so it cannot drift from the pages:
// the sitemap, the FAQ structured data, and each brief's "last modified" date.
// Run `npm run sync-seo` after you add a page, edit an FAQ answer or change a review date.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://syriainsight.ca";
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };

function text(html) {
  return html
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<\/(p|ul|ol|li)>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(\w+);/g, (match, name) => {
      if (!(name in entities)) throw new Error(`Unknown entity ${match}`);
      return entities[name];
    })
    .split("\n").map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}

function setData(html, id, data) {
  const json = JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
  return html.replace(new RegExp(`(<script type="application/ld\\+json" id="${id}">)[\\s\\S]*?(\\n  </script>)`), (_, open, close) => `${open}\n${json}${close}`);
}

const pages = readdirSync("site", { recursive: true })
  .map((path) => path.replaceAll("\\", "/"))
  .filter((path) => path.endsWith(".html") && path !== "404.html")
  .map((path) => path.replace(/\.html$/, "").replace(/^index$/, ""))
  .sort();

writeFileSync("site/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map((page) => `  <url><loc>${SITE}/${page}</loc></url>\n`).join("") + "</urlset>\n");

const faq = readFileSync("site/faq.html", "utf8");
const questions = [...faq.matchAll(/<details class="faq-item" id="(q\d+)"[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<div class="faq-body">([\s\S]*?)<\/div>\s*<\/details>/g)];
if (questions.length !== faq.split('class="faq-item"').length - 1) throw new Error("An FAQ item does not match the expected markup");
writeFileSync("site/faq.html", setData(faq, "faqData", {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${SITE}/faq`,
  inLanguage: "en-CA",
  mainEntity: questions.map(([, id, question, answer]) => ({
    "@type": "Question",
    url: `${SITE}/faq#${id}`,
    name: text(question).replace(/^Q\d+\. /, ""),
    acceptedAnswer: { "@type": "Answer", text: text(answer.replace(/<p class="small sources-inline[\s\S]*?<\/p>/g, "")) }
  }))
}));

for (const page of pages.filter((name) => name.startsWith("sectors/"))) {
  const path = `site/${page}.html`;
  const html = readFileSync(path, "utf8");
  const reviewed = html.match(/Content last reviewed: <time datetime="([\d-]+)">/)[1];
  const data = JSON.parse(html.match(/id="articleData">([\s\S]*?)<\/script>/)[1]);
  writeFileSync(path, setData(html, "articleData", { ...data, dateModified: reviewed }));
}
console.log(`${pages.length} pages in the sitemap, ${questions.length} FAQ answers`);
