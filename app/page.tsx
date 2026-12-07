import { getAllPosts } from "@/lib/posts";
import { BlogCard } from "@/components/BlogCard";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div>
      <h1 className="hidden text-4xl font-bold uppercase tracking-tight md:block">
        Ramiro Bergoglio
      </h1>
      <div className="md:mt-12">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            blog={{
              title: post.title,
              description: post.description,
              href: `/blog/${post.slug}`,
              tags: post.tags,
              date: post.date,
              img: post.img,
            }}
          />
        ))}
      </div>
    </div>
  );
}
