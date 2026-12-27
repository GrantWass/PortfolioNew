import professionalData from "./[id]/professionalData";
import projectData from "./project/[id]/projectData";
import { blogData } from "./blog/[id]/blogData";

export default function sitemap() {
  return [
    "",
    "/blog",
    ...Object.keys(professionalData).map((id) => `/${id}`),
    ...Object.keys(projectData).map((id) => `/project/${id}`),
    ...Object.keys(blogData).map((id) => `/blog/${id}`),
  ].map((path) => ({ url: `https://www.grantwasserman.com${path}` }));
}
