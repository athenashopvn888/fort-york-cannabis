import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "What Is a Torch Lighter? The Fort York Desk on Jet Flames";
const CANONICAL = "https://fortyorkcannabis.com/resources/what-is-a-torch-lighter";
const DESCRIPTION =
  "A torch lighter throws a straight blue jet that doesn't care about the wind at all.";

const BODY = `# What Is a Torch Lighter? The Fort York Desk on Jet Flames

Last checked: 2026-12-02

Fort York Desk note. It's a windy evening outside. You flick a regular lighter three times, cup your hand, flick again, and the flame just folds over sideways. Then a friend pulls out a lighter that hisses and throws a straight blue jet that doesn't care about the wind at all. That's the moment most people ask: **what is a torch lighter**, and do I actually need one? Fort York Cannabis has the short planning-note answer, the comparison, and a refill-and-storage checklist built from manufacturer instructions. Adults 19+ only.

## What is a torch lighter?

A torch lighter is a butane lighter that makes a focused, wind-resistant jet flame instead of a soft yellow one. Inside, butane is pushed through a very small nozzle and mixed with air before it lights. That premixing is what gives the flame its tight, hot, often blue look and the hiss you hear while it burns.

Quick anatomy:

- **Nozzle (jet).** Where the flame comes out. Some torches have one jet, some have several.
- **Ignition button.** Sparks the butane.
- **Flame adjuster.** Usually a small dial or slider for flame height.
- **Refill valve.** On the bottom, where the butane goes in.

Some also have a lock or safety catch. If yours does, use it.

## Torch lighter vs regular lighter: what's the difference?

The difference is the flame: a torch lighter throws a pressurized, focused jet that wind doesn't easily knock out, while a regular lighter makes a soft, flickering yellow flame that wind can bend or blow out. Both usually run on butane.

| | Torch lighter | Regular lighter |
|---|---|---|
| Flame shape | Narrow, straight jet | Soft, wide, flickering |
| Wind | Holds up well | Bends or goes out |
| Heat at the tip | Hotter and concentrated | Cooler and spread out |
| Sound | Audible hiss | Nearly silent |
| Fuel use | Burns butane faster | Lasts longer per fill |

One thing people forget: the tip stays hot for a moment after you let go. Give it a moment before it goes back in a pocket.

## Do you need a torch lighter for weed, or is a regular lighter fine?

No, you don't need a torch lighter for weed; a regular lighter is fine for most flower, and a torch is mainly a wind-and-precision tool. Here's how people split it:

- **Bowls and joints indoors:** a regular lighter does the job.
- **Windy conditions:** a torch holds its flame where a regular lighter won't.
- **Lighting a hemp wick:** either works. The wick is the part touching your flower.
- **Dab rigs:** that's separate gear with its own learning curve, and we're not covering it here.

One honest note: a torch flame is hot and focused, and one lighter guide warns it can scorch or crack thin glass if you hold it too close. Keep the flame on the flower, not the rim.

Comparing all three lighting options? Our explainer on [what a hemp wick is](/resources/what-is-a-hemp-wick) lines up hemp wick vs lighter vs matches. We won't redo it here.

## How do you refill a torch lighter safely?

You refill a torch lighter in a ventilated area, away from any flame, by purging the old air, filling it upside down in short presses, then waiting at least two minutes before lighting it. That's the manufacturer routine in one line. Here's the checklist version:

**Before you start**
1. **Make sure it can't fire.** Keep the cover closed and leave the ignition alone.
2. **Pick a spot with good airflow**, away from stoves, candles, sparks and other flames.
3. **Keep it pointed away from your face.**
4. **Turn the flame adjuster to its lowest setting.**

**Refill**
5. **Purge the air.** Hold the lighter upside down and press the refill valve with a small tool until the hissing stops.
6. **Turn it upside down** and press the butane can's nozzle straight onto the valve for a few seconds.
7. **Stop when it's full.** If liquid sprays back, the tank is full.

**After**
8. **Wait at least two minutes.** The lighter is cold right after filling and needs to warm to room temperature, and excess butane needs to clear.
9. **Listen.** If it hisses while it's off, don't light it.
10. **Light it away from your face**, starting on a low flame, then adjust.

That's how to refill a torch lighter without guesswork. Always follow the instructions that came with your lighter and on the butane can. They win over any checklist, including this one.

## Storage and carry checklist

- **Cool before pocketing.** The nozzle holds heat.
- **Lock engaged** when it's not in use.
- **Away from heat.** Not on a dashboard, a heater, a sunny windowsill or next to the stove.
- **Out of reach** of children and pets.
- **Hissing when off?** Stop using it. That can mean a leak or an overfill.

## Torch lighter: quick answers

- **What is a torch lighter, in one line?** A butane lighter with a focused, wind-resistant jet flame.
- **Is it hotter than a regular lighter?** At the tip, yes. That's why it needs more care.
- **Does it use more fuel?** Yes, torches burn butane faster.
- **Do you need a torch lighter for weed?** No. It's a choice, not a requirement.

## Come ask the desk

Now you know what is a torch lighter, how it compares to the one in your junk drawer, and how to refill it without drama. Got more gear questions? Ask the team at Fort York Cannabis. Directions and arrival notes are on our [visit page](/visit). Adults 19+ only.

Bring government-issued photo ID.`;

const ALLOWED_LINKS = new Set(["/resources/what-is-a-hemp-wick", "/visit"]);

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
  if (!BODY.includes("Last checked: 2026-12-02")) throw new Error("Last checked line is missing.");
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
    publishedTime: "2026-12-09",
    modifiedTime: "2026-12-09",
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
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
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

export default function TorchLighterPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <article className={styles.article}>{renderBody(BODY)}</article>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}
