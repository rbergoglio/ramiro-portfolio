# Ramiro Bergoglio – Portfolio Website

This is my personal portfolio website built with **Next.js**, deployed on **Vercel**, and styled with **Tailwind CSS**.  
It is a dark-only, blog-focused site by a **Fullstack Developer**, with Blog and About pages (an Experiments page exists but is hidden from the nav for now).

---

## Tech Stack

- **[Next.js 16](https://nextjs.org/)** – React framework with App Router  
- **TypeScript** – type safety  
- **[Tailwind CSS](https://tailwindcss.com/)** – utility-first CSS  
- **Lucide Icons** – modern SVG icon set  
- **Vercel** – hosting & deployment  
- **Cloudflare Domains** – custom domain + DNS  

---

## Getting Started

### 1. Install dependencies

I'm using Node v22.14.0.

```bash
npm install
npm run dev
```

### 2. Run dev server

Visit http://localhost:3000.

### 3. Type-check & Lint

```bash
npx tsc --noEmit    # Run TypeScript checks
npm run lint        # Run ESLint
```

### 4. Build & Preview Production

```bash
npm run build
npm run start
```


## Deployment

This project is deployed on Vercel.
Steps:

1. Push to GitHub
2. Connect repo to Vercel
3. Add custom domain (via Cloudflare)
4. Set environment variables in the Vercel dashboard

## Domain

I bought a domain from Cloudflare and configured the DNS records to point to the Vercel suggested config.

## Blog with MDX

### Stack
- **MDX**: write Markdown with embedded React components
- **gray-matter**: reads and parses the frontmatter (metadata between `---`) of MDX files
- **next-mdx-remote**: renders the MDX content as React components

### How it works
1. Posts are stored in `/content/posts/` as `.mdx` files
2. Each post starts with metadata (frontmatter):
```mdx
   ---
   title: "My Post"
   description: "Short description"
   date: "2025-12-29"
   tags: ["react"]
   img: "/images/my-post.jpg"
   ---
```
3. `/lib/posts.ts` uses `gray-matter` to read the files and extract the metadata
4. `/app/blog/[slug]/page.tsx` uses `next-mdx-remote` to render the content
5. A single dynamic template handles all posts automatically

### Advantage
Writing a post means creating a simple `.mdx` file. No code, just content.

### Adding a New Post

1. Create a file at `/content/posts/my-new-post.mdx`
2. Add the frontmatter:
```mdx
   ---
   title: "Post Title"
   description: "Short description"
   date: "2024-12-29"
   tags: ["tag1", "tag2"]
   img: "/images/my-post.jpg"
   ---
```
3. Write the content in Markdown
4. Optional: use React components with `<MyComponent />`

The post appears automatically on the home page (`/`) without touching any code. Its `img` is used as the thumbnail in the list and as the link-preview image when the post is shared.

## TODO

1. SEO
