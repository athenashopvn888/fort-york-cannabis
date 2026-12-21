import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "Pre-Rolls Explained: The Fort York Desk Guide to Singles, Packs and Paper";
const CANONICAL = "https://fortyorkcannabis.com/resources/pre-roll-types-decoded-fort-york";
const DESCRIPTION =
  "Pre-rolls look simple: a paper tube, ground flower inside, and a filter tip on one end.";

const BODY = `# Pre-Rolls Explained: The Fort York Desk Guide to Singles, Packs and Paper

Last checked: October 25, 2026

Fort York Menu Desk here, with a quick brief. Pre-rolls look simple: a paper tube, ground flower inside, a filter tip on one end. Then you open a menu and get hit with singles, multi-packs, half-gram minis, cones and "infused" labels. This page has **pre-rolls explained** in plain planning notes for adults 19+, so you know what a listing means before you walk over to our [Fort York weed dispensary](/weed-dispensary-fort-york).

## Before you go: what a pre-roll actually is

A pre-roll is dried cannabis that someone else ground and rolled for you. That is the whole idea. No grinder, no papers, no rolling skills required. In Canada, a plain pre-roll still counts as dried cannabis, so the package carries the same core label lines you would see on a jar of flower: the class of product, net weight, Total THC and Total CBD, a lot number, a packaging date and the yellow health warning box.

Quick check list:
- Paper + ground flower + tip = standard pre-roll.
- Anything added to the flower (extract coating, kief dusting) changes the product class. Read the class line.
- The name on the pack is a product name. The label numbers are the facts.

## Pre-rolls explained by format

Here is the format breakdown the desk uses when people ask what's what.

| Format | What you are looking at |
|---|---|
| Single | One roll, usually in its own tube |
| Multi-pack | Several smaller rolls in one package |
| Mini / "dog walker" | A short, slim roll; slang varies by shop |
| Cone | Tapered shape, wide end open before twisting shut |
| Infused | Flower plus an added extract; labelled as an extract, not dried cannabis |

Sizes on legal packs are stated in grams per roll and total net weight. Do the math on the package, not on vibes. A pack of several small rolls and one big single can carry the same total weight.

## Paper, tips and the bits nobody reads

Rolling papers come in different materials and thicknesses. Some packs list the paper type, some don't. Tips can be paper or card, sometimes glass on fancier formats. None of that tells you anything about what's inside the roll, but it does change the handling: thin paper is fragile, so keep packs in their tube and out of a hot pocket.

A pre-roll tube is also a storage tool. Keep it closed, cool and dark. Flower in a loose roll dries faster than flower in a sealed jar.

## Reading a pre-roll label at Fort York

Three lines matter most when you're comparing pre-rolls:

1. **Class.** Dried cannabis vs cannabis extract. Infused = extract.
2. **Net weight.** Per roll and total. 1g singles and 3g packs are common sizes you'll see written out.
3. **Packaging date.** Fresher packaging means the flower spent less time drying out in the tube.

THC and CBD numbers are printed as Total THC and Total CBD. They are lab numbers on a label, not a promise about anything else. Ask staff to walk you through a label if a line looks unfamiliar.

## Pre-rolls vs rolling your own

Some people want the full ritual: grinder, papers, the slow build. Others want the no-prep option. Both are just ways to package dried flower. If you'd rather plan the stop first, the [Fort York visit page](/visit) has the store details. For more desk notes on formats, the [Fort York guides hub](/guides) collects the rest.

## Desk notes: common pre-roll mix-ups

The questions at the counter repeat, so here are the usual ones with straight answers.

**"Is a pre-roll a different kind of weed?"** No. A standard pre-roll holds the same dried flower you'd find in a jar, just ground and rolled already. The class line on the label proves it: dried cannabis.

**"Why does one pack say extract when it looks like a regular roll?"** Because something was added to the flower inside. Once a roll carries an extract or kief, the product is labelled as a cannabis extract and follows that class. Health Canada treats mechanically separated resin like kief as an extract, so the class line changes too. Read it every time.

**"Are multi-packs just the same thing cut smaller?"** Usually they're smaller rolls packed together. The total net weight on the package tells you how much dried cannabis is in the whole box. Divide by the number of rolls for the per-roll weight if it isn't printed separately.

**"What's with the packaging date?"** It's the day the product was packaged. A pre-roll's flower is already ground, which exposes more surface to air than a whole bud. That's why a recent date is worth a quick glance.

## Planning-note checklist before you pick a pack

Use this as your trip list:

- Decide on format first: single, multi-pack or cone.
- Check the class line: dried cannabis or extract.
- Read net weight per roll and total.
- Note Total THC and Total CBD as printed numbers, nothing more.
- Look at the packaging date.
- Confirm the tube or pack closes properly.
- Keep it in the child-resistant package at home, out of reach of kids and pets.

## Carrying pre-rolls around the city

Ontario's public possession limit is 30 g of dried cannabis or the equivalent. Pre-rolls count by the weight of dried flower inside, so a handful of packs adds up quickly on paper. Keep them in the original labelled packaging so the weight is always clear.

## The short version

That's pre-rolls explained without the fluff: a pre-roll is pre-ground, pre-rolled dried flower; infused ones are extracts; the label gives you weight, class and date. Plan the trip, read the class line, keep the tube closed. Fort York Cannabis is for adults 19 and over. Staff ask for ID from anyone who looks under 25.`;

const ALLOWED_LINKS = new Set(["/weed-dispensary-fort-york", "/visit", "/guides"]);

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
  if (links.length !== 3) throw new Error("Article body must keep its three internal links.");
  for (const match of links) {
    if (!ALLOWED_LINKS.has(match[2])) throw new Error("Article body includes an unexpected link.");
  }
  if (!BODY.includes("Last checked: October 25, 2026")) throw new Error("Last checked line is missing.");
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
    publishedTime: "2026-12-21",
    modifiedTime: "2026-12-21",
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
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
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

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      const start = index;
      const firstNumber = Number(/^(\d+)\./.exec(line)?.[1] ?? "1");
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={`ol-${start}`} start={firstNumber}>
          {items.map((item, itemIndex) => (
            <li key={`oli-${start}-${itemIndex}`}>{inline(item, `oli-${start}-${itemIndex}`)}</li>
          ))}
        </ol>,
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

export default function PreRollTypesDecodedPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <article className={styles.article}>{renderBody(BODY)}</article>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}
