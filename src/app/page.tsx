
import Link from "next/link";
import { getBlogs, type WPPost } from "@/lib/wordpress";
import BlogCard from "@/components/BlogCard";

export default async function HomePage() {
  let posts: WPPost[] = [];

  try {
    const data = await getBlogs(1, 3);
    posts = data.posts;
  } catch (error) {
    console.error("Failed to fetch latest blogs:", error);
  }

  return (
    <main>
      <section className="hero hero--home">
        <div className="container">
          <span className="eyebrow">FLAVOR CATALYST JOURNAL</span>

          <h1>
            Discover what’s <span>next in food.</span>
          </h1>

          <p>
            Ideas, expertise and insights across food innovation,
            flavour development and product creation.
          </p>

          <Link href="/blogs" className="button button--orange">
            Explore all blogs ↗
          </Link>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LATEST FROM OUR JOURNAL</span>
            <h2>Recent articles</h2>
          </div>

          <Link href="/blogs" className="text-link">
            View all articles ↗
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            The latest articles could not be loaded. Please try again shortly.
          </div>
        )}
      </section>
    </main>
  );
}
