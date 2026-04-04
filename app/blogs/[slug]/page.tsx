// app/blogs/[slug]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, BlogSection } from "../_components/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

function renderSection(section: BlogSection, index: number) {
  switch (section.type) {
    case "paragraph":
      return (
        <p
          key={index}
          className="text-gray-600 leading-relaxed text-base md:text-lg"
        >
          {section.content}
        </p>
      );
    case "heading":
      return (
        <h2
          key={index}
          id={section.content?.toLowerCase().replace(/\s+/g, "-")}
          className="text-xl md:text-2xl font-extrabold text-gray-900 mt-10 mb-2"
        >
          {section.content}
        </h2>
      );
    case "bullets":
      return (
        <ul key={index} className="space-y-3 my-2">
          {section.items?.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-gray-600 text-base md:text-lg"
            >
              <span className="mt-2 w-2 h-2 rounded-full bg-orange-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure key={index} className="my-8">
          <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src={section.src!}
              alt={section.alt || ""}
              fill
              className="object-cover"
            />
          </div>
          {section.caption && (
            <figcaption className="text-sm text-gray-400 text-center mt-3 italic">
              {section.caption}
            </figcaption>
          )}
        </figure>
      );
    case "highlight":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-orange-500 bg-orange-50 px-6 py-4 rounded-r-xl my-6"
        >
          <p className="text-gray-800 font-medium text-base md:text-lg leading-relaxed italic">
            {section.content}
          </p>
        </blockquote>
      );
    default:
      return null;
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  const headings = post.sections.filter((s) => s.type === "heading");

  const words = post.title.split(" ");
  const orangePart = words.slice(-2).join(" ");
  const normalPart = words.slice(0, -2).join(" ");

  return (
    <div className="min-h-screen bg-white py-28">
      {/* Breadcrumb */}
      <div className="text-center pt-10 pb-6 px-5">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-orange-500 transition-colors">
            Adelt
          </Link>
          <span className="text-gray-300">›</span>
          <Link
            href="/blogs"
            className="hover:text-orange-500 transition-colors"
          >
            Blog
          </Link>
          <span className="text-gray-300">›</span>
          <span className="text-gray-600 truncate max-w-xs">{post.title}</span>
        </div>
      </div>

      {/* Centered Title + Badge + Description */}
      <div className="text-center px-5 md:px-16 pb-10 max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900 mb-5">
          {post.title}
        </h1>
        <span className="inline-block bg-gray-100 text-gray-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
          {post.category}
        </span>
        <p className="text-gray-500 text-base md:text-lg leading-relaxed">
          {post.description}
        </p>
      </div>

      {/* 3-Column Layout — KEY FIX: items-start on parent, self-start on asides */}
      <div className="px-5 md:pl-32 md:pr-14 pb-28 lg:pb-36">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* LEFT: Table of Contents — self-start + sticky */}
          <aside className="lg:w-52 shrink-0 order-2 lg:order-1 self-start sticky top-20">
            <p className="text-sm font-bold text-gray-900 mb-4">Contents</p>
            <nav className="space-y-1">
              {headings.map((h, i) => (
                <a
                  key={i}
                  href={`#${h.content?.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block text-sm text-gray-400 hover:text-gray-900 transition-colors leading-snug py-1"
                >
                  {h.content}
                </a>
              ))}
            </nav>
          </aside>

          {/* CENTER: Content */}
          <div className="flex-1 order-1 lg:order-2 min-w-0">
            {/* Hero Image with overlaid title */}
            <div
              className="relative w-full rounded-3xl overflow-hidden bg-gray-100 mb-10"
              style={{ minHeight: "420px" }}
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
                  {post.date} · {post.readTime}
                </p>
                <h2 className="text-white text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
                  {normalPart}{" "}
                  <span className="text-orange-400">{orangePart}</span>
                </h2>
              </div>
            </div>

            {/* Article Content */}
            <article className="space-y-6 max-w-2xl">
              {post.sections.map((section, index) =>
                renderSection(section, index),
              )}

              <div className="pt-12 border-t border-gray-100">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors text-sm"
                >
                  ← Back to all posts
                </Link>
              </div>
            </article>
          </div>

          {/* RIGHT: Sticky CTA — self-start + sticky */}
          <aside className="lg:w-56 shrink-0 order-3 self-start sticky top-10">
            <div className="space-y-4">
              {/* CTA Card */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                <p className="text-gray-900 font-bold text-base leading-snug mb-4">
                  Book a 15-min workshop for your business
                </p>
                <Link
                  href="/#contact"
                  className="flex items-center justify-between w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold py-3 px-5 rounded-xl transition-colors"
                >
                  <span>SCHEDULE A CALL</span>
                  <span className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-xs">
                    ↗
                  </span>
                </Link>
              </div>

              {/* Share */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                  Share this post
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://adelt.io/blogs/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-xs font-medium border border-gray-200 rounded-lg py-2 text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-colors"
                  >
                    Share on Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://adelt.io/blogs/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-xs font-medium border border-gray-200 rounded-lg py-2 text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-colors"
                  >
                    Share on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
