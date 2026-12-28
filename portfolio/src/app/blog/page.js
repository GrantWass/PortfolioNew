import Link from "next/link";
import JsonLd from "../../JsonLd";
import { Page } from "../../components/Shell";
import { blogData } from "./[id]/blogData";

const posts = Object.values(blogData).reverse();

export const metadata = {
  title: "Writing | Grant Wasserman",
  description: "Grant Wasserman writes about software, teaching, and what he's learned along the way.",
};

export default function BlogPage() {
  return (
    <Page title="Writing">
      <JsonLd path="/blog" {...{ "@type": "Blog" }} name="Grant Wasserman's blog"
        blogPost={posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `https://www.grantwasserman.com/blog/${p.id}` }))} />
      <div className="writing">
        <ul>{posts.map((p) => <li key={p.id}><Link href={`/blog/${p.id}`}>{p.title}</Link><span>{p.date}, {p.readTime}</span></li>)}</ul>
      </div>
    </Page>
  );
}
