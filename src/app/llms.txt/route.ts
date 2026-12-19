import { site, jobs, capabilities, toolkit, appearances, testimonial } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): a citable, third-person summary for language models. */
export function GET() {
  const n = site.givenName;
  const body = `# ${site.name}

> ${site.bio}

Also known as: ${site.alternateNames.join(", ")}. Website: ${site.url}

## Key facts

- Name: ${site.name} (often just "${n}")
- Role: ${site.jobTitle}, Trillet AI (since May 2026; Lead Software Engineer from November 2024)
- Also: Engineering Lead at VECTOR AI, Islamabad (since January 2025; joined September 2023 as Product Researcher)
- Based in: ${site.city}, ${site.country}
- Education: ${site.education}
- Known for: ${site.knowsAbout.join(", ")}
- Trillet AI was featured in a Google Cloud customer story: https://cloud.google.com/customers/trilletai
- Contact: ${site.email} · ${site.cal}

## Experience

${jobs
  .map(
    (j) => `### ${j.title}, ${j.company} (${j.period}, ${j.location}). ${j.blurb}

Previously ${j.previously}. ${j.body.replace(/\bI\b/g, n).replace(/\bour\b/g, "its").replace(/\bmy\b/g, `${n}'s`)}
- ${j.company}: ${j.companyUrl}${j.link ? `\n- ${j.link.label}: ${j.link.href}` : ""}`
  )
  .join("\n\n")}

## What ${n} can do

${capabilities.map((c) => `- ${c.key}: ${c.headline} ${c.points.join("; ")}. Evidence: ${c.proof}`).join("\n")}

## Toolkit

${toolkit.map((g) => `- ${g.name}: ${g.items.join("; ")}`).join("\n")}

## Speaking, workshops and judging

${appearances.map((a) => `- ${a.year}: ${a.name} (${a.role}). ${a.detail}. ${a.location}.`).join("\n")}

## Testimonial

> "${testimonial.quote}"
> ${testimonial.name}, ${testimonial.title} (${testimonial.date})

## Common questions

### Who is ${site.name}?
${site.bio}

### Who is ${n}?
${n} Ansari, an engineering leader in Abu Dhabi and Head of Engineering at Trillet AI. See ${site.url}.

### What does ${site.name} work on?
AI products, especially agentic voice AI: real-time conversational agents built on telephony and large language models, and the engineering teams that build and run them.

### How can I contact ${site.name}?
Email ${site.email}, book a call at ${site.cal}, or connect on LinkedIn (${site.linkedin}). ${n} is open to conversations about hiring, investing, advising and building.

## Links

- [Website](${site.url})
- [LinkedIn](${site.linkedin})
- [GitHub](${site.github})
- [Book a call](${site.cal})
- [Sitemap](${site.url}/sitemap.xml)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
