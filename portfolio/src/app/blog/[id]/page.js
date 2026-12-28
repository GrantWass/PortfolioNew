import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Page } from '../../../components/Shell';
import { blogData } from './blogData';
import ReactMarkdown from 'react-markdown';

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(blogData).map((id) => ({
    id: id,
  }));
}

export async function generateMetadata({ params }) {
  const blog = blogData[params.id];
  
  if (!blog) {
    return {
      title: 'Blog Not Found',
    };
  }

  return {
    title: `${blog.title} | Grant Wasserman`,
    description: blog.content.replaceAll('&apos;', "'").trim().slice(0, 155).replace(/\s+\S*$/, '…'),
  };
}

export default function BlogPost({ params }) {
  const blog = blogData[params.id];

  if (!blog) {
    notFound();
  }

  return (
    <Page title={blog.title} meta={`${blog.date}, ${blog.readTime}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blog.title,
            datePublished: new Date(`${blog.date} UTC`).toISOString().slice(0, 10),
            url: `https://www.grantwasserman.com/blog/${blog.id}`,
            author: { "@type": "Person", name: "Grant Wasserman", url: "https://www.grantwasserman.com" },
          }),
        }}
      />
      <article className="prose"><ReactMarkdown>{blog.content}</ReactMarkdown></article>
      <p className="back"><Link href="/blog">All writing</Link></p>
    </Page>
  );
}
