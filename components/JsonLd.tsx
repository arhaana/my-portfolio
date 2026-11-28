import content from "@/data/content.json";

export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${content.site.url}/#person`,
        "name": content.site.name,
        "url": content.site.url,
        "email": content.site.email,
        "jobTitle": "Computer Science Engineer | AI & Machine Learning",
        "description": content.site.description,
        "address": { "@type": "PostalAddress", "addressLocality": "Budapest", "addressCountry": "HU" },
        "sameAs": [content.site.social.linkedin, content.site.social.github],
        "alumniOf": [
          { "@type": "CollegeOrUniversity", "name": "Dayananda Sagar University" }
        ],
        "knowsAbout": content.skills.groups.flatMap(group => group.items)
      },
      {
        "@type": "WebSite",
        "@id": `${content.site.url}/#website`,
        "url": content.site.url,
        "name": `${content.site.name} Portfolio`,
        "description": content.site.description,
        "inLanguage": "en",
        "publisher": { "@id": `${content.site.url}/#person` }
      },
      ...content.projects.items.map(project => ({
        "@type": "CreativeWork",
        "@id": `${content.site.url}/#${project.id}`,
        "name": project.name,
        "description": project.description,
        "creator": { "@id": `${content.site.url}/#person` },
        "keywords": project.technologies.join(", ")
      })),
      ...content.research.items.map(publication => ({
        "@type": "ScholarlyArticle",
        "headline": publication.title,
        "author": { "@id": `${content.site.url}/#person` },
        "isPartOf": { "@type": "Periodical", "name": publication.publication },
        "datePublished": "2025-05"
      }))
    ]
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />;
}
