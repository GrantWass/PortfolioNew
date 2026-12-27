import Link from 'next/link';
import styles from './blog.module.css';
import JsonLd from '../../JsonLd';

const blogPosts = [
  {
    id: 'senior-year-reflection',
    title: 'Senior Year Reflection',
    excerpt: 'Looking back on my final year of college and the lessons learned along the way.',
    date: 'January 10, 2026',
    readTime: '5 min read',
  },
  {
    id: 'teaching-calculus-taught-me-how-to-think-again',
    title: 'Teaching Calculus Taught Me How to Think Again',
    date: 'April 26, 2026',
    readTime: '6 min read'
  }
];

export const metadata = {
  title: "Blog - Grant's Portfolio",
  description: "Read Grant's thoughts and reflections on software development, college life, and career growth.",
};

export default function BlogPage() {
  return (
    <div className={styles.container}>
      <JsonLd
        path="/blog"
        {...{ '@type': 'Blog' }}
        name="Grant Wasserman's blog"
        blogPost={blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `https://www.grantwasserman.com/blog/${post.id}`,
        }))}
      />
      <div className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>
        <h1 className={styles.title}>Blog</h1>
        <p className={styles.subtitle}>
          Thoughts, reflections, and insights from my journey
        </p>
      </div>

      <div className={styles.blogGrid}>
        {blogPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className={styles.blogCard}
          >
            <div className={styles.cardContent}>
              <h2 className={styles.blogTitle}>{post.title}</h2>
              <p className={styles.blogExcerpt}>{post.excerpt}</p>
              <div className={styles.blogMeta}>
                <span className={styles.date}>{post.date}</span>
                <span className={styles.readTime}>{post.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
