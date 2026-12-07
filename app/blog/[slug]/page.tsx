import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Tag } from '@/components/Tag';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map(post => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      images: [post.img],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.img],
    },
  };
}

export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl pt-4 md:pt-0">
      <Link href="/" className="mb-8 inline-block text-sm text-muted transition-colors hover:text-accent">
        ← Blog
      </Link>
      <header className="mb-8 border-b border-border pb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <time>{post.date}</time>
          
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </header>

      <div className="prose prose-invert md:prose-lg max-w-none
        prose-headings:font-bold prose-headings:tracking-tight
        prose-h1:text-4xl prose-h1:mb-4
        prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
        prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
        prose-p:leading-7 prose-p:mb-4
        prose-a:text-accent 
        prose-code:before:content-[''] prose-code:after:content-['']
        prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:border prose-pre:border-white/10
      ">
        <MDXRemote 
        source={post.content}
        options={{
            mdxOptions: {
            rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]],
            },
        }}
        />
      </div>
    </article>
  );
}