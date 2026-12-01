import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "What Is a Rolling Tray? The Flat, Boring Tool That Saves Your Stash From the Couch";
const CANONICAL = "https://fortyorkcannabis.com/resources/what-is-a-rolling-tray";
const DESCRIPTION =
  "A rolling tray is a flat sheet with a raised lip that keeps flower crumbs off the couch and carpet.";

const BODY = `# What Is a Rolling Tray? The Flat, Boring Tool That Saves Your Stash From the Couch

Last checked: 2026-11-25

Fort York Desk note. You break up a bud on the coffee table. Half of it ends up in the carpet, a few crumbs vanish into the couch, and the stem rolls under the remote. Every adult who rolls has lived this. So, **what is a rolling tray**, and why would anyone bother with a flat sheet of metal with a lip on it? Quick planning notes below. For adults 19+.

## What is a rolling tray?

A rolling tray is a flat tray with raised edges where you break up flower and roll, so nothing ends up scattered across the table. That's the whole definition. The raised lip is the point: bits stay on the tray instead of on the floor.

It isn't a grinder, a rolling machine or a storage box. It's a work surface. Think of it as the cutting board of your weed kit.

### What a rolling tray isn't

- **Not a grinder.** It doesn't break anything up for you. It just catches what you break up.
- **Not a rolling machine.** Machines do the rolling motion. A tray only gives you a place to do it.
- **Not a stash container.** It's open on top. Flower goes back in its own package when you're done.

## What is a rolling tray used for?

A rolling tray is used to give you one contained spot to prep flower, roll, and clean up, all without losing anything over the edge. In practice, that covers a few jobs:

| Job | What the tray does |
|---|---|
| Breaking up flower | Catches every crumb in one place |
| Pulling stems and seeds | Gives you room to sort them off to the side |
| Filling papers or cones | Loose bits fall back onto the tray, not the floor |
| Collecting leftovers | Tilt the tray and funnel the extra into a small container |
| Holding your kit | Papers, a lighter and a wick sit in one place, not in five pockets |

The leftovers row is the quiet win. Without a tray, the bits you drop are just gone.

## What to look for in a rolling tray

No brands here, no prices, no picks. Just the checks that matter before you choose one:

- **Size.** Big enough to work on without your elbows hitting the edge. Small enough to fit the shelf or drawer where it'll live.
- **Edge height.** A real lip, not a decorative one. Too low and crumbs slide off. Too tall and it's awkward to tilt.
- **Flat base.** It should sit dead flat on a table and not rock.
- **Corners.** Rounded corners make it easier to sweep leftovers out. Sharp inside corners trap bits.
- **Surface.** Smooth and easy to wipe. Textured or deeply engraved surfaces grab resin and dust.
- **Material.** Metal, plastic, wood and silicone are all out there. Metal and plastic wipe clean fast; wood can stain and doesn't like soaking; silicone can be rolled up but picks up lint.

None of those is a ranking. It's about fitting your space and how you work.

## How do you use a rolling tray?

You use a rolling tray by setting it flat, doing all your prep inside its edges, and tipping the leftovers back into a container before you put it away. Here's how to use a rolling tray, planning-note version:

1. **Clear a flat spot.** Table, desk or counter. Not your lap.
2. **Set out your kit** at one end of the tray: papers or cones, a lighter, a wick if you use one.
3. **Break up the flower** in the middle of the tray. Pull stems to one corner.
4. **Roll over the tray.** Technique is its own topic; the one line here is: keep your hands above the tray the whole time, so anything that falls lands on it.
5. **Tilt and collect.** Use a card or the tray's corner to guide leftovers into a small container.
6. **Pack up.** Flower back in its package, tray wiped, everything stored.

If you light with a wick, our guide to [what a hemp wick is](/resources/what-is-a-hemp-wick) covers how that works.

## How do you clean a rolling tray?

You clean a rolling tray by tipping out the loose bits, wiping it with a dry cloth, and then using a damp cloth with a little dish soap for anything sticky. That covers most trays most of the time.

Quick checklist by situation:

- **After each use:** tip, brush, dry wipe. Thirty seconds.
- **Sticky spots:** warm water and a drop of dish soap on a cloth, then dry it straight away so metal doesn't spot.
- **Stubborn resin on metal or plastic:** a cotton pad with a little rubbing alcohol, then a water wipe. Do this away from any flame, with a window open.
- **Wood or painted trays:** skip the alcohol and skip soaking. A barely damp cloth only, then dry.

Store it flat so it doesn't warp.

## A rolling tray and your space

A tray also solves a sharing-space problem. Roommates, partners, a small condo: one tray means one defined zone instead of crumbs on every surface. Keep it with the rest of your stash, closed away, out of reach of children and pets. That part matters more than what the tray looks like.

## Rolling tray quick answers

- **What is a rolling tray, in one line?** A flat tray with raised edges for prepping and rolling flower.
- **Do you need a rolling tray?** No. A clean plate or a flat box lid can work. A tray is just built for the job.
- **Is a rolling tray the same as a rolling machine?** No. A machine does the rolling; a tray is the surface.
- **What size rolling tray should you get?** Whatever fits your table and your storage spot. There's no standard.

## Before you head over

Now you know what is a rolling tray and what it does. Got more questions about gear words and how things work? Ask the team at Fort York Cannabis. Directions and arrival notes are on our [visit page](/visit). Adults 19+ only.

Bring government-issued photo ID.`;

const ALLOWED_LINKS = new Set(["/resources/what-is-a-hemp-wick", "/visit"]);

function assertArticleCopy() {
  const blob = `${TITLE}\n${DESCRIPTION}\n${BODY}`;
  if (DESCRIPTION.length > 155) throw new Error("Meta description is longer than 155 characters.");
  if (!DESCRIPTION.endsWith(".")) throw new Error("Meta description must be one sentence.");
  if ((DESCRIPTION.match(/\./g) || []).length !== 1) throw new Error("Meta description must be one sentence.");
  if (blob.includes("3.5")) throw new Error("Article copy includes a forbidden string.");
  const links = [...BODY.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  if (links.length !== 2) throw new Error("Article body must keep its two internal links.");
  for (const match of links) {
    if (!ALLOWED_LINKS.has(match[2])) throw new Error("Article body includes an unexpected link.");
  }
  if (!BODY.includes("Last checked: 2026-11-25")) throw new Error("Last checked line is missing.");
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
    publishedTime: "2026-12-01",
    modifiedTime: "2026-12-01",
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
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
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
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={`ol-${start}`}>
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

export default function RollingTrayPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <article className={styles.article}>{renderBody(BODY)}</article>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}
