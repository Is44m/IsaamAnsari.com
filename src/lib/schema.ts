import { site, jobs, appearances, faqs } from "./site";

const id = (frag: string) => `${site.url}/#${frag}`;

/**
 * One connected JSON-LD graph. This is where credibility lives for search and
 * answer engines (roles with dates, case study, events, education, alternate
 * names) without cluttering the visible page.
 */
export function buildJsonLd() {
  const person = {
    "@type": "Person",
    "@id": id("person"),
    name: site.name,
    alternateName: site.alternateNames,
    givenName: site.givenName,
    familyName: site.familyName,
    url: site.url,
    mainEntityOfPage: { "@id": id("profile") },
    email: `mailto:${site.email}`,
    image: {
      "@type": "ImageObject",
      "@id": id("headshot"),
      url: `${site.url}/Headshot.png`,
      width: 800,
      height: 800,
      caption: `${site.name} speaking on stage`,
    },
    jobTitle: site.jobTitle,
    description: site.bio,
    worksFor: jobs.map((j) => ({ "@id": id(j.id) })),
    hasOccupation: jobs.map((j) => ({
      "@type": "Occupation",
      name: `${j.title}, ${j.company}`,
      occupationLocation: { "@type": "City", name: j.location },
      description: `${j.title} at ${j.company} (from ${j.start}); previously ${j.previously}. ${j.body.replace(/\bI\b/g, site.givenName)}`,
      skills: j.tags.join(", "),
    })),
    alumniOf: { "@type": "CollegeOrUniversity", name: site.education, url: "https://www.nu.edu.pk" },
    homeLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
    },
    knowsAbout: site.knowsAbout,
    award: ["Pakistan delegate, Huawei Seeds for the Future Tech4Good competition, Tashkent (2024)"],
    sameAs: [site.linkedin, site.github],
    performerIn: appearances.map((a) => ({
      "@type": "Event",
      name: a.name,
      description: `${a.role}: ${a.detail}`,
      startDate: a.year,
      location: { "@type": "Place", name: a.location },
      performer: { "@id": id("person") },
    })),
  };

  const orgs = jobs.map((j) => ({
    "@type": "Organization",
    "@id": id(j.id),
    name: j.company,
    url: j.companyUrl,
    ...(j.link ? { subjectOf: { "@type": "CreativeWork", name: j.link.label, url: j.link.href } } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site.url,
        name: site.name,
        alternateName: ["Isaam", "isaamansari.com"],
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": id("person") },
        about: { "@id": id("person") },
      },
      {
        "@type": "ProfilePage",
        "@id": id("profile"),
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        isPartOf: { "@id": id("website") },
        mainEntity: { "@id": id("person") },
        primaryImageOfPage: { "@id": id("headshot") },
        dateModified: site.updated,
      },
      person,
      ...orgs,
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        isPartOf: { "@id": id("profile") },
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
