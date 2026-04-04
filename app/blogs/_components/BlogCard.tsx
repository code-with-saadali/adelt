// app/blogs/_components/BlogCard.tsx
import Image from "next/image"
import Link from "next/link"

interface BlogCardProps {
  title: string
  description: string
  image: string
  slug: string
  category: string
  date: string
  readTime: string
}

export default function BlogCard({
  title,
  description,
  image,
  slug,
  category,
  date,
  readTime,
}: BlogCardProps) {
  return (
    <Link href={`/blogs/${slug}`} className="group cursor-pointer flex flex-col">

      {/* Image */}
      <div className="relative h-60 w-full overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Arrow */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow group-hover:bg-orange-500 group-hover:text-white transition">
          ↗
        </div>

        {/* Category badge */}
        <div className="absolute bottom-4 left-4 bg-white text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </div>
      </div>

      {/* Text */}
      <div className="pt-4">
        <p className="text-xs text-gray-400 mb-2">{date} · {readTime}</p>
        <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors leading-snug">
          {title}
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  )
}