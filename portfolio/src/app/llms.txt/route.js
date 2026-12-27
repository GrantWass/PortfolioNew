import professionalData from "../[id]/professionalData";
import projectData from "../project/[id]/projectData";
import { blogData } from "../blog/[id]/blogData";

const SITE = "https://www.grantwasserman.com";

export const dynamic = "force-static";

// A plain-text summary for AI assistants, built from the same data as the pages.
export function GET() {
  const text = `# Grant Wasserman

> Software engineer. Portfolio of projects, work experience and writing.

## Experience
${Object.entries(professionalData).map(([id, x]) => `- [${x.title} at ${x.company}](${SITE}/${id}): ${x.duration}`).join("\n")}

## Projects
${Object.entries(projectData).map(([id, x]) => `- [${x.title}](${SITE}/project/${id}): ${x.summary}`).join("\n")}

## Writing
${Object.values(blogData).map((x) => `- [${x.title}](${SITE}/blog/${x.id}): ${x.date}`).join("\n")}

## Links
- GitHub: https://github.com/GrantWass
- LinkedIn: https://www.linkedin.com/in/grant-wass/
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
