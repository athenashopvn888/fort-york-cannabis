import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "Cone vs Joint: The Fort York Desk Breakdown on Shape, Burn and Paper";
const CANONICAL = "https://fortyorkcannabis.com/resources/cones-vs-joints";
const DESCRIPTION =
  "A cone and a joint hold the same thing: ground flower in paper.";

const BODY = `# Cone vs Joint: The Fort York Desk Breakdown on Shape, Burn and Paper

Last checked: October 27, 2026

Desk brief, short and to the point. A cone and a joint hold the same thing: ground flower in paper. But they're built differently, they fill differently and they burn differently. If you've ever stood at a counter wondering about **cone vs joint**, here's what actually separates the two, with zero brand talk. Fort York Cannabis, adults 19+.

## Cone vs joint: the 30-second answer

- **A joint** is rolled by hand from a flat paper. It's usually a straight cylinder, the same width end to end.
- **A cone** starts as a paper that's already shaped into a tapered tube: narrow at the tip, wide at the open end. You fill it and twist it closed. No rolling.

Same ingredients. Different build.

## How each one gets made

### The joint: built from flat paper

A hand-rolled joint starts with a flat sheet. You load ground flower along the crease, shape it with your fingers, tuck the paper edge under, roll and seal along the glue line. Most people add a tip or crutch at one end. The result depends entirely on the hands that made it, which is the appeal and the risk.

### The cone: built from a pre-shaped paper

**Pre rolled cones** arrive as empty paper cones, usually with a tip already glued in. You drop ground flower into the wide end, a little at a time, and pack it down with a thin stick or a packing tool. Then you twist the open end shut. There's no tucking and no sealing a seam, because the seam was sealed at the factory.

Planning note: cones are faster and more consistent. Joints are more flexible. That's the core trade.

## Shape changes the burn

The shape isn't just cosmetic.

| | Joint | Cone |
|---|---|---|
| Shape | Straight cylinder | Tapers from wide end to narrow tip |
| How it's filled | Rolled around the flower | Flower poured in, then packed |
| Seam | Sealed by hand | Factory-sealed |
| Burn | Even, if rolled evenly | Starts wide, narrows as it goes |
| Consistency | Varies with skill | Very consistent shape |
| Customization | Any size, any thickness | Limited to the cone you have |

A cone has more flower at the lit end and less near the tip, so it starts wide and burns down toward a narrower base. A well-rolled joint keeps the same width the whole way. A badly rolled joint, though, can run or burn unevenly along a loose seam. Cones skip that problem.

## Pre rolled joints vs pre rolled cones: what the words mean

Here's where the menu language gets confusing:

- **Pre rolled joints** (often just "pre-rolls") are already filled and closed. Someone else did the work. You open the tube and it's ready.
- **Pre rolled cones** are empty paper. You still supply the flower and do the filling.

So the word "pre-rolled" means opposite things depending on what follows it. One is a finished product. The other is a paper accessory. Read the listing name all the way to the end.

Plenty of finished pre-rolls are cone-shaped too. So when someone says "cone vs joint," they may also be asking about shape, not who filled it.

## Paper types, in plain words

Both cones and joints use the same basic rolling paper materials:

- **Hemp papers.** Usually a little thicker and a little more textured.
- **Rice papers.** Thin and light, easy to see through.
- **Wood-pulp papers.** The classic, common option.
- **Bleached vs unbleached.** White papers are bleached; brown papers are left natural. That's a colour and processing difference.

Thin papers burn more quietly but tear more easily. Thicker papers are more forgiving when you're learning. Cones come in the same material choices as flat papers, just pre-shaped.

## When people pick each one

There's no right answer. These are the common reasons:

**People pick a cone when they:**
- Want speed and a consistent shape every time.
- Haven't learned to roll, or don't want to.
- Want a factory-sealed seam with no tucking.

**People pick a hand-rolled joint when they:**
- Like controlling the size and thickness.
- Prefer a straight, even burn.
- Already have flat papers in the drawer.
- Treat rolling as part of the routine.

**People pick a finished pre-roll when they:**
- Want zero prep.

Three routes, one destination. Pick the one that fits your hands and your time.

## Desk checklist: before you buy papers or cones

- Check the size. Small cones and small papers are easier to control.
- Check the material: hemp, rice or wood pulp.
- Check for a built-in tip if you're buying cones.
- Keep papers and cones dry. Damp paper won't burn evenly.

## Where the cone vs joint debate lands

**Cone vs joint** isn't a contest. It's a choice about how much work you want to do and how much control you want back. Cones trade flexibility for consistency; joints trade consistency for control.

For more format notes from the desk, see the [Fort York pre-roll guides](/resources/pre-roll-guides). When you're ready, the [Fort York Cannabis visit page](/visit) has directions. Adults 19 and over, government-issued photo ID required.`;

const ALLOWED_LINKS = new Set(["/resources/pre-roll-guides", "/visit"]);

function assertArticleCopy() {
  const blob = `${TITLE}\n${DESCRIPTION}\n${BODY}`;
  if (DESCRIPTION.length > 155) throw new Error("Meta description is longer than 155 characters.");
  if (!DESCRIPTION.endsWith(".")) throw new Error("Meta description must be one sentence.");
  if ((DESCRIPTION.match(/\./g) || []).length !== 1) throw new Error("Meta description must be one sentence.");
  if (blob.includes("3.5")) throw new Error("Article copy includes a forbidden string.");
  if (/\/flower\/|\/items\/|Farmers Link|telnyx|\bSOD\b/i.test(blob)) {
    throw new Error("Article copy includes a forbidden claim or link.");
  }
  const links = [...BODY.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  if (links.length !== 2) throw new Error("Article body must keep its two internal links.");
  for (const match of links) {
    if (!ALLOWED_LINKS.has(match[2])) throw new Error("Article body includes an unexpected link.");
  }
  if (!BODY.includes("Last checked: October 27, 2026")) throw new Error("Last checked line is missing.");
  if (!BODY.startsWith(`# ${TITLE}`)) throw new Error("Article H1 does not match the title.");
}

assertArticleCopy();

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  authors: [{ name: "Fort York Cannabis" }],
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: "Fort York Cannabis",
    publishedTime: "2026-12-28",
    modifiedTime: "2026-12-28",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  mainEntityOfPage: CANONICAL,
  url: CANONICAL,
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: "Fort York Cannabis" },
  publisher: { "@type": "Organization", name: "Fort York Cannabis" },
};

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    if (match[1] && match[2] && ALLOWED_LINKS.has(match[2])) {
      nodes.push(
        <Link key={`${keyPrefix}-link-${index}`} href={match[2]}>
          {match[1]}
        </Link>,
      );
    } else if (match[3]) {
      nodes.push(<strong key={`${keyPrefix}-strong-${index}`}>{match[3]}</strong>);
    }
    last = start + match[0].length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function splitRow(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSeparator(line: string) {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function renderBody(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
      blocks.push(<Tag key={`h-${index}`}>{inline(heading[2], `h-${index}`)}</Tag>);
      index += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      const start = index;
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ul key={`ul-${start}`}>
          {items.map((item, itemIndex) => (
            <li key={`li-${start}-${itemIndex}`}>{inline(item, `li-${start}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      const start = index;
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        if (!isSeparator(lines[index])) rows.push(splitRow(lines[index]));
        index += 1;
      }
      const [head, ...body] = rows;
      if (head) {
        blocks.push(
          <div key={`table-${start}`} className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {head.map((cell, cellIndex) => (
                    <th key={`th-${start}-${cellIndex}`}>{inline(cell, `th-${start}-${cellIndex}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, rowIndex) => (
                  <tr key={`tr-${start}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`td-${start}-${rowIndex}-${cellIndex}`}>{inline(cell, `td-${start}-${rowIndex}-${cellIndex}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    blocks.push(<p key={`p-${index}`}>{inline(line, `p-${index}`)}</p>);
    index += 1;
  }

  return blocks;
}

export default function ConesVsJointsPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <article className={styles.article}>{renderBody(BODY)}</article>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}
