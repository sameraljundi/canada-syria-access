// Rebuilds everything that is repeated across pages, so it cannot drift:
// the shared header and footer, table labels, the search index, the sitemap, and the structured data for search engines.
// Run `npm run sync` after you add a page, edit a heading, an FAQ answer or a review date, or change scripts/partials/.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://syriainsight.ca";
const header = readFileSync("scripts/partials/header.html", "utf8");
const footer = readFileSync("scripts/partials/footer.html", "utf8");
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

// On a phone each table row becomes its own block, so every cell carries its column name.
// The roles keep the table readable to screen readers when CSS changes how it is displayed.
function labelTables(html, path) {
  return html.replace(/<table class="table[^"]*"[\s\S]*?<\/table>/g, (table) => {
    const heads = [...table.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((match) => text(match[1]));
    return table
      .replace(/<table class="([^"]*)"[^>]*>/, '<table class="$1" role="table">')
      .replace(/<(thead|tbody)\b[^>]*>/g, '<$1 role="rowgroup">')
      .replace(/<th\b[^>]*>/g, '<th scope="col" role="columnheader">')
      .replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g, (_, cells) => {
        let column = 0;
        const row = cells.replace(/<td\b([^>]*)>/g, (_, attributes) => `<td${attributes.replace(/ (data-label|role)="[^"]*"/g, "")} role="cell" data-label="${heads[column++]}">`);
        if (column && column !== heads.length) throw new Error(`${path} has a table row with ${column} cells under ${heads.length} headings`);
        return `<tr role="row">${row}</tr>`;
      });
  });
}

function setBlock(html, name, content, path) {
  const block = new RegExp(`(<!-- ${name} -->\\n)[\\s\\S]*?(  <!-- /${name} -->)`);
  if (!block.test(html)) throw new Error(`${path} has no <!-- ${name} --> block`);
  return html.replace(block, (_, open, close) => open + content + close);
}

const files = readdirSync("site", { recursive: true })
  .map((path) => path.replaceAll("\\", "/"))
  .filter((path) => path.endsWith(".html"))
  .sort();
const index = [];
const pages = [];
let questionCount = 0;

for (const file of files) {
  const path = `site/${file}`;
  const page = file.replace(/\.html$/, "").replace(/^index$/, "");
  const before = readFileSync(path, "utf8");
  // A page that shows its own review date near the top sets the date in its footer too.
  const reviewed = (before.match(/<p class="updated">.*?Last reviewed:? (<time[^>]*>[^<]*<\/time>)/) ?? before.match(/<!-- footer -->[\s\S]*?(<time[^>]*>[^<]*<\/time>)/))?.[1];
  const current = page.startsWith("sectors/") ? "/sectors" : `/${page}`;
  const nav = header.replace(/<nav[\s\S]*?<\/nav>/, (html) => html.replace(`href="${current}"`, `href="${current}" aria-current="page"`));
  let html = setBlock(before, "header", nav, path);
  html = setBlock(html, "footer", reviewed ? footer.replace("{{reviewed}}", reviewed) : footer.replace(/.*{{reviewed}}.*\n/, ""), path);
  html = labelTables(html, path);
  const title = text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);

  if (file !== "404.html") {
    pages.push(page);
    const kind = page === "tools" ? "Tool" : page.startsWith("sectors/") ? "Brief" : "Page";
    index.push([page ? title : "Home", `/${page}`, kind]);
    if (page !== "faq" && page !== "changelog") {
      const name = text(html.match(/<title>([\s\S]*?)<\/title>/)[1]).replace(/ — SyriaInsight$/, "");
      for (const [, id, heading] of html.matchAll(/<section[^>]* id="([^"]+)"[^>]*>\s*(?:<div class="section-head">\s*)?<h2[^>]*>([\s\S]*?)<\/h2>/g)) {
        index.push([text(heading), `/${page}#${id}`, "Section", name]);
      }
    }
    for (const [, id, term] of html.matchAll(/<div class="term" id="([^"]+)">\s*<dt>([\s\S]*?)<\/dt>/g)) index.push([text(term), `/${page}#${id}`, "Glossary"]);
  }

  if (page === "faq") {
    const questions = [...html.matchAll(/<details class="qa" id="(q\d+)" data-also="([^"]*)">\s*<summary>([\s\S]*?)<\/summary>\s*<div class="qa-body">([\s\S]*?)<\/div>\s*<\/details>/g)];
    if (questions.length !== html.split('class="qa"').length - 1) throw new Error("An FAQ item does not match the expected markup");
    questionCount = questions.length;
    for (const [, id, also, question] of questions) index.push([text(question), `/faq#${id}`, "FAQ", also]);
    html = setData(html, "faqData", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      url: `${SITE}/faq`,
      inLanguage: "en-CA",
      mainEntity: questions.map(([, id, , question, answer]) => ({
        "@type": "Question",
        url: `${SITE}/faq#${id}`,
        name: text(question),
        acceptedAnswer: { "@type": "Answer", text: text(answer.replace(/<div class="qa-sources">[\s\S]*?<\/div>/g, "")) }
      }))
    });
  }

  if (page.startsWith("sectors/")) {
    if (!html.includes('<p class="changed">')) throw new Error(`${path} needs a "What changed" line under its review date`);
    const data = JSON.parse(html.match(/id="articleData">([\s\S]*?)<\/script>/)[1]);
    html = setData(html, "articleData", { ...data, headline: title, dateModified: reviewed.match(/datetime="([\d-]+)"/)[1] });
  }

  if (html !== before) writeFileSync(path, html);
}

writeFileSync("site/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.sort().map((page) => `  <url><loc>${SITE}/${page}</loc></url>\n`).join("") + "</urlset>\n");
writeFileSync("site/js/search-index.js", "// Built by scripts/sync.mjs. Each row is title, address, kind, extra search words.\nwindow.SI_SEARCH_INDEX = [\n" +
  index.map((row) => "  " + JSON.stringify(row)).join(",\n") + "\n];\n");
console.log(`${pages.length} pages in the sitemap, ${questionCount} FAQ answers, ${index.length} search entries`);
