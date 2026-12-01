// The home page bio: one entry per "Bio length" stop, shortest first (the page opens on the first).
// Modelled on mfrashad.com (docs/design/refs/rashad/bio-lengths.md). Written 8 Oct 2026, updated 1 Dec 2026 to match the resume.
// Inline syntax: [text](href) is a link, [D]agangNow is the DagangNow mark, and a paragraph that starts with
// **Heading** on its own line gets a small heading above it.
export const bioStops: string[][] = [
  ["Software engineer, backend and data platforms."],
  ["Software engineer at Ola Digital, working on backend and data platforms."],
  [
    "Software engineer at Ola Digital, working on backend and data platforms. [Portrait photographer](https://www.instagram.com/rith_bennet/) on the side.",
  ],
  [
    "Software engineer at Ola Digital, working on backend and data platforms. [Portrait photographer](https://www.instagram.com/rith_bennet/) on the side. Tinkering with AI in every way he can.",
  ],
  [
    'Software engineer at Ola Digital, working on backend and data platforms. [Portrait photographer](https://www.instagram.com/rith_bennet/) and the campus ["camera guy"](/gallery). Tinkering with AI in every way he can.',
  ],
  [
    'Software engineer at Ola Digital, working on backend and data platforms. [Portrait photographer](https://www.instagram.com/rith_bennet/) and the campus ["camera guy"](/gallery). Tinkering with AI in every way he can. Also works out, [writes](/blog), and could yap about cameras and tech for hours.',
  ],
  [
    "Harith is a software engineer at Ola Digital, working on backend and data platforms. Before that he built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's a [portrait photographer](https://www.instagram.com/rith_bennet/) on the side and is currently tinkering with AI in every way he can. He also enjoys working out and [writing](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's a [portrait photographer](https://www.instagram.com/rith_bennet/) on the side, and right now he's tinkering with AI in every way he can. He also enjoys working out and [writing](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC.",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    'At university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition.',
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    'At university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    'At university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "His first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer.",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. He's based in Kuala Lumpur, and right now he's tinkering with AI in every way he can.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    'At university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "His first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department.",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer and photographer who has been tinkering with computers since he was 15. Since November 2026 he's been a developer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that, as a solution developer at Daganoss Digital, he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast.",
    "[His journey](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC and started at UTM, where he went on to study computer science (software engineering).",
    'At university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "His first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department.",
    "In his free time, he [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer and photographer who has been tinkering with computers since he was 15. Since November 2026 he's been a developer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that, as a solution developer at Daganoss Digital, he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. [Learn more about him](/about).",
    "**Early days**\n[His unconventional path](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC. He started UTM's foundation year in 2021, then studied computer science (software engineering) from 2022 until he graduated.",
    '**The camera guy**\nAt university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "**Back to tech**\nHis first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department.",
    "**Personal**\nHe [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer and photographer who has been tinkering with computers since he was 15. Since November 2026 he's been a developer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that, as a solution developer at Daganoss Digital, he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. [Learn more about him](/about).",
    "**Early days**\n[His unconventional path](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC. He started UTM's foundation year in 2021, then studied computer science (software engineering) from 2022 until he graduated.",
    '**The camera guy**\nAt university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it.',
    "**Back to tech**\nHis first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department.",
    "**Now**\nRight now he's tinkering with AI in every way he can, from agents to self-hosting. He's planning his own server to run it all on.",
    "**Personal**\nHe [shoots portraits](https://www.instagram.com/rith_bennet/), works out, [writes a diary](/blog), and could yap about cameras and tech for hours.",
  ],
  [
    "Harith is a software engineer and photographer who has been tinkering with computers since he was 15. Since November 2026 he's been a developer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that, as a solution developer at Daganoss Digital, he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. [Learn more about him](/about).",
    "**Early days**\n[His unconventional path](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC. He started UTM's foundation year in 2021, then studied computer science (software engineering) from 2022 until he graduated.",
    '**The camera guy**\nAt university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it. He shoots on a Sony A7R III.',
    "**Back to tech**\nHis first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department. In July 2026 he moved full-time to Daganoss Digital, where he'd been building DagangNow part-time since May.",
    "**Now**\nRight now he's tinkering with AI in every way he can, from agents to self-hosting. He's planning his own server to run it all on.",
    "**Personal**\nHe [shoots portraits](https://www.instagram.com/rith_bennet/), enjoys working out, and could yap about cameras and tech for hours. He also [writes a diary and AI reports](/blog) on this site about what he's building and learning.",
  ],
  [
    "Harith is a software engineer and photographer who has been tinkering with computers since he was 15. Since November 2026 he's been a developer at Ola Digital, doing data and backend work on AWS for a national fuel retailer. Before that, as a solution developer at Daganoss Digital, he designed and built [D]agangNow, a commerce platform that helps small brands and SMEs launch online fast. [Learn more about him](/about).",
    "**Early days**\n[His unconventional path](/about) started at 15, when he burned Linux onto CDs to bring his dad's old 500 MB laptop to life. At 18, fresh out of high school, he built his first gaming PC. He started UTM's foundation year in 2021, then studied computer science (software engineering) from 2022 until he graduated.",
    '**The camera guy**\nAt university he became ["the camera guy"](/gallery). As president of the Sakura Seisaku Club, he ran workshops and studio shoots to teach people everything he knew about lighting, camera settings and composition. His proudest shoot was his first concert, for SOG (Sekumpulan Orang Gila), orchestra and all, and he got paid for it. He shoots on a Sony A7R III.',
    "**Back to tech**\nHis first hackathon, DevMatch, ended with nothing built. At the next one, Loophole, he went in just for fun and came out with his first product, [The Conch](https://github.com/rithbennet/theconch): shake it, ask it what to do, and get a cryptic, useless answer. In August 2025 he joined Asterisk Digital as an intern and became a full-stack engineer there in February 2026, building mobile apps, running data pipelines on AWS for an energy company, and prototyping an AI tool for their whole department. In July 2026 he moved full-time to Daganoss Digital, where he'd been building DagangNow part-time since May.",
    "**Now**\nRight now he's tinkering with AI in every way he can, from agents to self-hosting. He's planning his own server to run it all on.",
    "**Personal**\nHe [shoots portraits](https://www.instagram.com/rith_bennet/), enjoys working out, and could yap about cameras and tech for hours. He also [writes a diary and AI reports](/blog) on this site about what he's building and learning.",
    "**What he believes**\nHarith believes you should be passionate about the things you love, and that life is an endless journey of learning. That's the part he loves most.",
  ],
];

export type BioPart = { text: string; href?: string } | { mark: true };

const INLINE = /\[D\]agangNow|\[([^\]]+)\]\(([^)]+)\)/g;

export function parseParagraph(source: string): { heading?: string; parts: BioPart[] } {
  const heading = source.match(/^\*\*(.+?)\*\*\n/);
  const body = heading ? source.slice(heading[0].length) : source;
  const parts: BioPart[] = [];
  let last = 0;
  for (const m of body.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) parts.push({ text: body.slice(last, at) });
    parts.push(m[1] ? { text: m[1], href: m[2] } : { mark: true });
    last = at + m[0].length;
  }
  if (last < body.length) parts.push({ text: body.slice(last) });
  return { heading: heading?.[1], parts };
}

/** words in a stop as read on the page, used for the slider's spoken value */
export const wordCount = (stop: string[]) =>
  stop
    .join(" ")
    .replace(/\[D\]agangNow/g, "DagangNow")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
