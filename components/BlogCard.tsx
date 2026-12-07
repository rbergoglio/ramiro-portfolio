import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/Tag";

export type BlogCardProps = {
  title: string;
  description: string;
  tags?: string[];
  date: string;
  href: string;
  img: string;
};

export function BlogCard({ blog }: { blog: BlogCardProps }) {
  return (
    <Link href={blog.href} className="group block">
      <article className="flex flex-col gap-5 border-b border-border py-8 md:flex-row md:items-center md:gap-8 md:py-10">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl md:order-2 md:aspect-[4/3] md:w-72 md:shrink-0">
          <Image
            src={blog.img}
            alt=""
            fill
            sizes="(min-width: 768px) 288px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1 md:order-1">
          <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">
            {blog.title}
          </h2>
          <p className="mt-2 text-muted">{blog.description}</p>
          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {blog.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}
          <time className="mt-5 block text-sm text-muted">{blog.date}</time>
        </div>
      </article>
    </Link>
  );
}
