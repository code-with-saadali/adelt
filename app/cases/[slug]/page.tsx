import Image from "next/image";
import { notFound } from "next/navigation";
import { cases } from "../data";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const caseItem = cases.find((item) => item.slug === slug);

  if (!caseItem) return notFound();

  return (
    <div className="min-h-screen px-5 md:pl-32 md:pr-14 py-5">

      {/* Mobile: stacked layout */}
      <div className="lg:hidden mb-10">
        <div className="bg-[#F5F4F0] rounded-3xl p-6">
          <h1 className="text-3xl font-semibold mb-3">{caseItem.title}</h1>
          <p className="text-gray-500 mb-6">UAE — Banking, Fintech</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {caseItem.tags.map((tag, i) => (
              <span key={i} className="px-3 py-1.5 bg-[#EBEAE6] rounded-full text-sm text-gray-600">
                {tag}
              </span>
            ))}
          </div>

          <h2 className="text-xl font-semibold mb-2">Client</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{caseItem.description}</p>

          <h2 className="text-xl font-semibold mb-2">Process</h2>
          <p className="text-gray-600 leading-relaxed">{caseItem.process}</p>

          <div className="flex gap-4 mt-8">
            <div className="bg-orange-500 text-white rounded-2xl flex-1 p-4">
              <h3 className="text-2xl font-bold">3 directions</h3>
              <p className="text-sm opacity-90">website, UX/UI and SMM</p>
            </div>
            <div className="bg-white flex-1 rounded-2xl p-4">
              <h3 className="text-2xl font-bold">140%</h3>
              <p className="text-sm text-gray-600">decrease in cost per lead</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: images stacked */}
      <div className="lg:hidden space-y-6">
        {caseItem.images.map((img, i) => (
          <div key={i} className="relative w-full h-64 sm:h-80 rounded-3xl overflow-hidden shadow-sm">
            <Image src={img} alt={`${caseItem.title}-${i}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Desktop: fixed left + scrollable right */}
      <div className="hidden lg:block">
        {/* LEFT SIDE - FIXED */}
        <div className="fixed w-[38%]">
          <div className="bg-[#F5F4F0] rounded-3xl p-5">
            <h1 className="text-4xl font-semibold mb-4">{caseItem.title}</h1>
            <p className="text-gray-500 mb-8">UAE — Banking, Fintech</p>

            <div className="flex flex-wrap gap-3 mb-10">
              {caseItem.tags.map((tag, i) => (
                <span key={i} className="px-4 py-2 bg-[#EBEAE6] rounded-full text-sm text-gray-600">
                  {tag}
                </span>
              ))}
            </div>

            <h2 className="text-2xl font-semibold mb-3">Client</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">{caseItem.description}</p>

            <h2 className="text-2xl font-semibold mb-3">Process</h2>
            <p className="text-gray-600 leading-relaxed">{caseItem.process}</p>

            <div className="flex gap-6 mt-10">
              <div className="bg-orange-500 text-white rounded-2xl w-[50%] p-5">
                <h3 className="text-3xl font-bold">3 directions</h3>
                <p className="text-sm opacity-90">website, UX/UI and SMM</p>
              </div>
              <div className="bg-white w-[50%] rounded-2xl p-5">
                <h3 className="text-3xl font-bold">140%</h3>
                <p className="text-sm text-gray-600">decrease in cost per lead</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - scrollable */}
        <div className="ml-[calc(44%+2.5rem)] space-y-12">
          {caseItem.images.map((img, i) => (
            <div key={i} className="relative w-full h-125 rounded-3xl overflow-hidden shadow-sm">
              <Image src={img} alt={`${caseItem.title}-${i}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}