import type { Metadata } from "next";
import Image from "next/image";
import { Github, Linkedin } from "lucide-react";

export const metadata: Metadata = { title: "About" };

const links = [
  { href: "https://github.com/rbergoglio", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/rbergoglio/", label: "LinkedIn", Icon: Linkedin },
];

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About</h1>
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[220px_1fr]">
        <Image
          src="/ramiro.jpeg"
          alt="Ramiro Bergoglio"
          width={300}
          height={300}
          className="h-56 w-56 rounded-xl object-cover"
        />
        <div className="space-y-4 text-zinc-300">
          <p>
            I'm a software developer with 7 years of experience. I made this blog to share my experiences and learnings.
          </p>
          <p>
            Some topics I'm interested in are: python, math, AI, agentic AI. Feel free to reach out if you want to discuss any of these topics!
          </p>
        </div>
      </div>

      <h2 className="mt-14 text-xl font-semibold tracking-tight">Get in touch</h2>
      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Icon className="h-5 w-5" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
