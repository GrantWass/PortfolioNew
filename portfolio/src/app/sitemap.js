import professionalData from "./[id]/professionalData";
import projectData from "./project/[id]/projectData";
import { blogData } from "./blog/[id]/blogData";

export default function sitemap() {
  return [
    { path: "" },
    { path: "/blog" },
    ...Object.keys(professionalData).map((id) => ({ path: `/${id}` })),
    ...Object.keys(projectData).map((id) => ({ path: `/project/${id}` })),
    ...Object.values(blogData).map(({ id, date }) => ({ path: `/blog/${id}`, lastModified: new Date(`${date} UTC`) })),
  ].map(({ path, ...rest }) => ({ url: `https://www.grantwasserman.com${path}`, ...rest }));
}
