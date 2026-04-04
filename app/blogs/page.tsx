'use client'

// app/blogs/page.tsx
import { useState } from "react"
import BlogCard from "./_components/BlogCard"
import { blogPosts } from "./_components/data"

const categories = ["All posts", "Agency life", "Case study", "Marketing", "How To"]

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("All posts")

  const filtered =
    activeCategory === "All posts"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory)

  return (
    <section className="px-5 md:pl-32 md:pr-14 py-28 lg:py-36">

      <h1 className="text-4xl font-extrabold mb-10">Our blog</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200
              ${
                activeCategory === cat
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-500"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((post) => (
          <BlogCard
            key={post.id}
            title={post.title}
            description={post.description}
            image={post.image}
            slug={post.slug}
            category={post.category}
            date={post.date}
            readTime={post.readTime}
          />
        ))}
      </div>

    </section>
  )
}