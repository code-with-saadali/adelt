export interface BlogSection {
  type: "paragraph" | "heading" | "bullets" | "image" | "highlight"
  content?: string
  items?: string[]
  src?: string
  alt?: string
  caption?: string
}

export interface BlogPost {
  id: number
  slug: string
  title: string
  description: string
  image: string
  category: string
  date: string
  readTime: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "how-we-built-a-strong-brand-identity-from-scratch",
    title: "How We Built a Strong Brand Identity from Scratch",
    description:
      "Explore our step-by-step process of creating a powerful brand identity that resonates with audiences and stands out in a crowded market.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80",
    category: "Case study",
    date: "March 12, 2025",
    readTime: "7 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Building a brand identity from scratch is one of the most exciting and challenging tasks a creative agency can take on. It requires deep research, strategic thinking, and a bold creative vision that aligns with the client's core values.",
      },
      {
        type: "heading",
        content: "Starting with discovery",
      },
      {
        type: "paragraph",
        content:
          "We started by diving deep into the client's industry, competitors, and target audience. Understanding the landscape was crucial before putting pen to paper. We conducted stakeholder interviews, customer surveys, and competitive audits to build a full picture.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=900&q=80",
        alt: "Brand discovery workshop",
        caption: "Our team running a brand discovery workshop with the client",
      },
      {
        type: "heading",
        content: "The creative direction phase",
      },
      {
        type: "paragraph",
        content:
          "Our design team explored three distinct creative directions — each with its own color palette, typography system, and visual language. We presented these directions to the client with strategic rationale behind each choice.",
      },
      {
        type: "bullets",
        items: [
          "Direction A: Bold and geometric — targeting a younger, tech-savvy audience",
          "Direction B: Refined and editorial — positioning as a premium, established brand",
          "Direction C: Warm and organic — focusing on human connection and authenticity",
        ],
      },
      {
        type: "highlight",
        content:
          "After three rounds of collaborative refinement, Direction B emerged as the clear winner — aligning perfectly with their enterprise growth goals.",
      },
      {
        type: "heading",
        content: "Final deliverables",
      },
      {
        type: "paragraph",
        content:
          "The final brand identity package included everything the client needed to launch confidently across all channels.",
      },
      {
        type: "bullets",
        items: [
          "Custom wordmark and icon system",
          "Full color system with primary, secondary, and neutral palettes",
          "Typography guidelines with licensed font files",
          "Brand asset library (print + digital ready)",
          "Brand usage guidelines document",
        ],
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=900&q=80",
        alt: "Final brand identity",
        caption: "The final brand identity system presented to the client",
      },
      {
        type: "paragraph",
        content:
          "The result was a brand that felt authentic, memorable, and built to last. Six months after launch, the client reported a 40% increase in inbound leads and consistent positive feedback from enterprise prospects on brand perception.",
      },
    ],
  },
  {
    id: 2,
    slug: "top-marketing-strategies-that-actually-work-in-2025",
    title: "Top Marketing Strategies That Actually Work in 2025",
    description:
      "Learn the most effective marketing strategies driving real growth for agencies and businesses in today's competitive landscape.",
    image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=1200&q=80",
    category: "Marketing",
    date: "February 28, 2025",
    readTime: "6 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Marketing in 2025 looks very different from what it did just a few years ago. The brands winning today combine data-driven decisions with genuine human connection — and they are not afraid to experiment.",
      },
      {
        type: "heading",
        content: "Intent-based content marketing",
      },
      {
        type: "paragraph",
        content:
          "The most impactful strategy we have seen is intent-based content marketing. Instead of publishing broadly, brands are hyper-focusing on the exact questions their ideal customers are asking — and answering them better than anyone else on the internet.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80",
        alt: "Content strategy session",
        caption: "Mapping out an intent-based content strategy",
      },
      {
        type: "heading",
        content: "Short-form video dominance",
      },
      {
        type: "paragraph",
        content:
          "Short-form video continues to dominate. Platforms reward authenticity over production quality. Brands that show real people, real processes, and real stories are consistently outperforming those with polished but hollow content.",
      },
      {
        type: "bullets",
        items: [
          "Behind-the-scenes content gets 3x more engagement than product showcases",
          "Videos under 60 seconds have the highest completion rates across all platforms",
          "Founder-led content builds trust faster than brand accounts",
          "Repurposing long-form content into short clips maximizes ROI",
        ],
      },
      {
        type: "heading",
        content: "Community-led growth",
      },
      {
        type: "highlight",
        content:
          "Building a loyal community around your brand creates a compounding asset that no algorithm update can take away. It is the most durable marketing investment you can make.",
      },
      {
        type: "paragraph",
        content:
          "Whether through a Discord server, a newsletter, or a membership program — brands that invest in community are seeing dramatically higher retention rates and lower customer acquisition costs over time.",
      },
      {
        type: "heading",
        content: "AI-powered personalization",
      },
      {
        type: "paragraph",
        content:
          "AI is allowing even small businesses to deliver tailored experiences at scale. From dynamic email sequences to personalized landing page copy, smart automation is leveling the playing field between large brands and small agencies.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80",
        alt: "AI marketing tools",
        caption: "AI tools are reshaping how brands personalize at scale",
      },
    ],
  },
  {
    id: 3,
    slug: "a-day-inside-our-creative-agency-workflow",
    title: "A Day Inside Our Creative Agency Workflow",
    description:
      "Take a behind-the-scenes look at how our team collaborates, creates, and delivers exceptional work every single day.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    category: "Agency life",
    date: "February 14, 2025",
    readTime: "5 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Ever wonder what a typical day looks like inside a creative agency? Spoiler: no two days are the same — and that is exactly what makes it exciting. Here is an honest look at how we operate.",
      },
      {
        type: "heading",
        content: "Morning standup",
      },
      {
        type: "paragraph",
        content:
          "Our mornings start with a 15-minute team standup at 9:30 AM. Each person shares what they are working on, any blockers they are facing, and where they might need help. It keeps everyone aligned without drowning in lengthy meetings.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80",
        alt: "Team standup meeting",
        caption: "Our daily standup — short, focused, and energizing",
      },
      {
        type: "heading",
        content: "Deep work hours",
      },
      {
        type: "paragraph",
        content:
          "By 10 AM, the creative work begins in earnest. We protect a two-hour deep work block where no meetings are scheduled and Slack notifications are silenced. This is where the real creative magic happens.",
      },
      {
        type: "bullets",
        items: [
          "Designers work in Figma on brand and web projects",
          "Strategists write briefs and content frameworks",
          "Developers push code and review pull requests",
          "Project managers update timelines and client communications",
        ],
      },
      {
        type: "heading",
        content: "Lunch and reset",
      },
      {
        type: "highlight",
        content:
          "Lunch is sacred at our agency. We step away from screens, eat together, and talk about anything except work. This reset makes the afternoon measurably more productive.",
      },
      {
        type: "heading",
        content: "Afternoon collaboration",
      },
      {
        type: "paragraph",
        content:
          "Afternoons are reserved for client presentations, feedback reviews, and collaborative working sessions. This is when ideas get stress-tested, refined, and turned into something truly great through the friction of different perspectives.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=900&q=80",
        alt: "Team collaboration session",
        caption: "Collaborative review sessions happen every afternoon",
      },
      {
        type: "paragraph",
        content:
          "By end of day, we wrap up with a short async update in our project management tool. No late-night emails. No weekend messages. We protect our team's time fiercely — it is what keeps creativity alive long-term.",
      },
    ],
  },
  {
    id: 4,
    slug: "how-to-design-a-website-that-converts-visitors",
    title: "How to Design a Website That Converts Visitors",
    description:
      "Discover the proven techniques and design principles that turn casual website visitors into paying customers.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80",
    category: "How To",
    date: "January 30, 2025",
    readTime: "8 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "A beautiful website that does not convert is just an expensive art project. The goal of any business website is to guide visitors toward a meaningful action — and do it in a way that feels natural, not pushy.",
      },
      {
        type: "heading",
        content: "Clarity over cleverness",
      },
      {
        type: "paragraph",
        content:
          "Within three seconds of landing on your page, a visitor should know exactly what you do, who you do it for, and what they should do next. Ambiguity kills conversions faster than bad design.",
      },
      {
        type: "highlight",
        content:
          "Your headline is doing the most work on your page. It should speak directly to the pain your customer is feeling — not just describe what you offer.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&q=80",
        alt: "Website design wireframe",
        caption: "Clear hierarchy and messaging are the foundation of conversion",
      },
      {
        type: "heading",
        content: "Social proof placement",
      },
      {
        type: "paragraph",
        content:
          "Social proof is non-negotiable. Testimonials, case studies, client logos, and real results build trust faster than any marketing copy. The key is placement — proof should appear right next to your calls-to-action, not buried at the bottom.",
      },
      {
        type: "bullets",
        items: [
          "Place client logos above the fold for immediate credibility",
          "Use specific results in testimonials — numbers beat adjectives",
          "Video testimonials convert 2x better than text alone",
          "Case study links next to CTAs reduce hesitation significantly",
        ],
      },
      {
        type: "heading",
        content: "Speed and performance",
      },
      {
        type: "paragraph",
        content:
          "Speed matters more than most designers admit. A one-second delay in page load time can drop conversions by 7%. Optimize every image, minimize third-party scripts, and use a fast hosting provider close to your audience.",
      },
      {
        type: "heading",
        content: "Call-to-action design",
      },
      {
        type: "bullets",
        items: [
          "Use specific, action-oriented CTA copy — 'Book a free 30-min call' beats 'Contact us'",
          "One primary CTA per page — avoid decision paralysis",
          "Make buttons large enough to be obvious on mobile",
          "Use contrast, not just color, to make CTAs stand out",
        ],
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
        alt: "Conversion rate optimization",
        caption: "Testing CTA variations can dramatically improve conversion rates",
      },
    ],
  },
  {
    id: 5,
    slug: "content-marketing-tips-for-small-businesses",
    title: "Content Marketing Tips for Small Businesses",
    description:
      "Grow your business with smart, sustainable content strategies that do not require a big team or a big budget.",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
    category: "Marketing",
    date: "January 18, 2025",
    readTime: "6 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Content marketing is one of the highest-ROI strategies available to small businesses — but only when done with intention and consistency. Here is how to do it right without burning out.",
      },
      {
        type: "heading",
        content: "Choose one primary channel first",
      },
      {
        type: "paragraph",
        content:
          "Trying to be everywhere at once is the fastest route to producing mediocre content everywhere. Pick the platform where your ideal customers already spend time and go deep on it before expanding.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=900&q=80",
        alt: "Content planning",
        caption: "Focus beats volume — pick your channel and commit",
      },
      {
        type: "heading",
        content: "Create content that solves real problems",
      },
      {
        type: "highlight",
        content:
          "The best content answers the exact questions your customers are already searching for. You do not need creative genius — you need to listen better than your competitors.",
      },
      {
        type: "bullets",
        items: [
          "Use Google's 'People Also Ask' section to find real questions",
          "Mine your customer support emails for content ideas",
          "Answer objections you hear on sales calls in blog posts",
          "Document your own processes — your expertise is content",
        ],
      },
      {
        type: "heading",
        content: "Repurpose ruthlessly",
      },
      {
        type: "paragraph",
        content:
          "One in-depth blog post can become a LinkedIn article, a newsletter, a short video script, three social media graphics, and a podcast episode talking point. You do not need more ideas — you need to extract more value from the ideas you already have.",
      },
      {
        type: "heading",
        content: "Build a sustainable content calendar",
      },
      {
        type: "paragraph",
        content:
          "Consistency beats perfection every time. A blog post published every two weeks for a year will outperform a perfect post published twice a year. Build a calendar you can actually maintain and protect it.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=900&q=80",
        alt: "Content calendar planning",
        caption: "A simple, consistent content calendar is worth more than a complex one you abandon",
      },
    ],
  },
  {
    id: 6,
    slug: "rebranding-a-startup-our-complete-process",
    title: "Rebranding a Startup: Our Complete Process",
    description:
      "A transparent look at how we successfully rebranded a fast-growing startup from strategy through launch.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
    category: "Case study",
    date: "January 5, 2025",
    readTime: "9 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Rebranding is a high-stakes project. Done right, it repositions a company for massive growth. Done wrong, it confuses loyal customers and erodes years of trust. Here is exactly how we approached one of our most complex rebrand projects.",
      },
      {
        type: "heading",
        content: "The challenge",
      },
      {
        type: "paragraph",
        content:
          "When this startup came to us, they had outgrown their original brand entirely. What worked as a scrappy early-stage identity felt mismatched with the enterprise clients they were now targeting. The brand was holding them back from the conversations they needed to be having.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=900&q=80",
        alt: "Brand audit process",
        caption: "The brand audit revealed significant gaps between perception and aspiration",
      },
      {
        type: "heading",
        content: "Brand audit and research",
      },
      {
        type: "bullets",
        items: [
          "Reviewed all existing brand touchpoints across digital and print",
          "Conducted competitor positioning analysis across 12 direct competitors",
          "Ran customer perception surveys with 60 existing clients",
          "Interviewed 8 lost prospects to understand brand-related friction",
        ],
      },
      {
        type: "highlight",
        content:
          "The research revealed a clear theme: the brand was perceived as capable but not premium. Every design decision in the rebrand was made to close that gap.",
      },
      {
        type: "heading",
        content: "The new visual identity",
      },
      {
        type: "paragraph",
        content:
          "The new visual identity featured a clean geometric logo with custom letterforms, a sophisticated color system anchored by deep navy and warm gold, and a photography style that showcased real client results rather than generic stock imagery.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1613909207039-6b173b755cc1?w=900&q=80",
        alt: "New brand identity",
        caption: "The final brand system — confident, premium, and distinctly theirs",
      },
      {
        type: "heading",
        content: "Phased launch strategy",
      },
      {
        type: "paragraph",
        content:
          "We staged the launch carefully — internal rollout and team alignment first, then a phased external rollout across website, LinkedIn, and sales materials. This avoided the confusion of a sudden overnight change.",
      },
      {
        type: "paragraph",
        content:
          "The outcome exceeded expectations. The startup closed two enterprise deals within 90 days of the rebrand going live, directly attributing the brand upgrade as a factor in the decision.",
      },
    ],
  },
  {
    id: 7,
    slug: "social-media-trends-you-should-not-ignore",
    title: "Social Media Trends You Should Not Ignore",
    description:
      "Stay ahead of the curve with the social media trends that are reshaping how brands connect with their audiences right now.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80",
    category: "Marketing",
    date: "December 20, 2024",
    readTime: "5 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Social media is evolving faster than ever. The strategies that worked two years ago are now table stakes — and the brands winning today are the ones who spotted what was coming before it became obvious.",
      },
      {
        type: "heading",
        content: "Authenticity has officially won",
      },
      {
        type: "paragraph",
        content:
          "Polished, corporate content is being systematically outperformed by raw, honest, behind-the-scenes content. Audiences have developed a finely tuned radar for anything that feels manufactured — and they scroll right past it.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&q=80",
        alt: "Authentic brand content",
        caption: "Real moments outperform staged photography across every platform",
      },
      {
        type: "heading",
        content: "Long-form content comeback",
      },
      {
        type: "highlight",
        content:
          "LinkedIn newsletters, 10-minute YouTube videos, and detailed threads are all seeing strong engagement as audiences actively seek depth and substance over surface-level takes.",
      },
      {
        type: "heading",
        content: "Micro-influencer partnerships",
      },
      {
        type: "bullets",
        items: [
          "Micro-influencers (10K–100K followers) deliver 60% higher engagement rates",
          "Their audiences trust their recommendations more deeply",
          "Cost per engagement is dramatically lower than macro-influencers",
          "Niche alignment produces significantly better conversion rates",
        ],
      },
      {
        type: "heading",
        content: "Social commerce acceleration",
      },
      {
        type: "paragraph",
        content:
          "The gap between content discovery and purchase is closing rapidly. Platforms are building increasingly seamless native checkout experiences, and brands that have optimized their social storefronts are seeing direct, attributable revenue from their content.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=80",
        alt: "Social commerce",
        caption: "Social commerce is removing friction between discovery and purchase",
      },
    ],
  },
  {
    id: 8,
    slug: "how-we-manage-tight-deadlines-without-stress",
    title: "How We Manage Tight Deadlines Without Stress",
    description:
      "The systems, mindsets, and processes we use to consistently deliver high-quality work even under serious time pressure.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
    category: "Agency life",
    date: "December 8, 2024",
    readTime: "6 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Tight deadlines are a fact of agency life. The question is never whether you will face them — it is whether you have the systems in place to handle them without sacrificing quality or burning out your team.",
      },
      {
        type: "heading",
        content: "Prevention over reaction",
      },
      {
        type: "paragraph",
        content:
          "The best way to handle a deadline crunch is to prevent it from happening. We use a project management system that maps every deliverable to a timeline from the moment a project kicks off. When everyone knows what is due and when, surprises become rare.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&q=80",
        alt: "Project planning",
        caption: "Detailed upfront planning is the single most effective deadline strategy",
      },
      {
        type: "heading",
        content: "Scope clarity saves everything",
      },
      {
        type: "highlight",
        content:
          "Many 'tight deadline' situations are actually scope creep in disguise. Documenting exactly what is included — and communicating immediately when requests fall outside that scope — prevents most crises before they start.",
      },
      {
        type: "heading",
        content: "Triage when it matters",
      },
      {
        type: "paragraph",
        content:
          "When a genuine crunch hits, we triage ruthlessly. Not everything needs to be perfect. We identify what absolutely must be excellent, what just needs to be good enough, and what can be cut entirely without impacting the outcome.",
      },
      {
        type: "bullets",
        items: [
          "Identify the three things that matter most to the client",
          "Apply premium effort to those three things only",
          "Simplify or defer everything else without guilt",
          "Communicate proactively — clients handle honesty much better than surprises",
        ],
      },
      {
        type: "heading",
        content: "Protect your team's energy",
      },
      {
        type: "paragraph",
        content:
          "Burning people out to hit one deadline destroys productivity for the following weeks. We would rather have an honest conversation with a client about timeline than deliver burned-out, subpar work that damages our reputation and our team.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=900&q=80",
        alt: "Team energy management",
        caption: "A rested team always produces better work than an exhausted one",
      },
    ],
  },
  {
    id: 9,
    slug: "beginner-guide-to-building-a-business-website",
    title: "Beginner Guide to Building a Business Website",
    description:
      "A practical, no-fluff guide to getting your business online with a website that looks professional and actually works.",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=80",
    category: "How To",
    date: "November 25, 2024",
    readTime: "7 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Building your first business website can feel overwhelming — there are endless platforms, opinions, and options. Here is the clear, practical guide we wish we had when we started.",
      },
      {
        type: "heading",
        content: "Define the purpose first",
      },
      {
        type: "paragraph",
        content:
          "Before choosing a platform or picking colors, get crystal clear on what your website needs to do. Is it to generate leads? Sell products? Showcase your portfolio? Your answer determines every decision that follows.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
        alt: "Website planning",
        caption: "Start with purpose — everything else flows from clarity here",
      },
      {
        type: "heading",
        content: "Choosing the right platform",
      },
      {
        type: "bullets",
        items: [
          "Webflow — best for design-forward sites with no code needed",
          "Squarespace — best for creatives and service businesses starting out",
          "Shopify — best if selling physical or digital products",
          "WordPress — best for maximum flexibility if you have technical help",
          "Framer — best for fast, modern sites with great animations",
        ],
      },
      {
        type: "heading",
        content: "Map your site structure",
      },
      {
        type: "paragraph",
        content:
          "Before writing a single word of copy, map out your pages. Most business websites need exactly five pages to start — resist the urge to build more until you have evidence that more is needed.",
      },
      {
        type: "highlight",
        content:
          "Home, About, Services, Work or Portfolio, and Contact. That is your entire site. Start there and add pages only when you have a specific reason to.",
      },
      {
        type: "heading",
        content: "Invest in real photography",
      },
      {
        type: "paragraph",
        content:
          "Nothing undermines a professional website like low-quality images. Budget for at least one professional photography session. Good photos of your team and your work will do more for conversions than any clever copy.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&q=80",
        alt: "Professional photography",
        caption: "Real photography builds trust that stock images simply cannot",
      },
      {
        type: "paragraph",
        content:
          "Finally — publish before it is perfect. A live website generating real feedback is worth infinitely more than a perfect website still being refined in a private staging environment.",
      },
    ],
  },
  {
    id: 10,
    slug: "design-trends-that-will-dominate-this-year",
    title: "Design Trends That Will Dominate This Year",
    description:
      "Explore the modern UI and UX trends that forward-thinking designers and agencies are already using to shape the future of digital experiences.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    category: "Case study",
    date: "November 10, 2024",
    readTime: "6 min read",
    sections: [
      {
        type: "paragraph",
        content:
          "Design is always moving forward. Staying aware of where things are heading helps you produce work that feels current and intentional — without blindly chasing every trend that appears on Dribbble.",
      },
      {
        type: "heading",
        content: "Bento grid layouts",
      },
      {
        type: "paragraph",
        content:
          "Bento grid layouts are dominating product marketing pages and feature showcases. Inspired by the organized compartments of a Japanese bento box, these asymmetric modular grids create visual interest while organizing dense information with clarity.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1618788372246-79faff0c3742?w=900&q=80",
        alt: "Bento grid design",
        caption: "Bento grids bring order to complexity without sacrificing visual interest",
      },
      {
        type: "heading",
        content: "Bold expressive typography",
      },
      {
        type: "highlight",
        content:
          "Type is no longer just a carrier of information — it is the primary visual element. Oversized headlines, unexpected font pairings, and kinetic type are defining the look of every forward-thinking brand right now.",
      },
      {
        type: "heading",
        content: "Motion as a design layer",
      },
      {
        type: "paragraph",
        content:
          "Motion design is no longer optional or decorative. Users now expect interfaces to respond, transition, and animate in ways that feel alive and intentional. The brands getting this right are using motion to communicate meaning, not just add polish.",
      },
      {
        type: "bullets",
        items: [
          "Micro-interactions that confirm actions and reduce uncertainty",
          "Scroll-triggered reveals that guide attention through the page",
          "Smooth page transitions that maintain context between views",
          "Loading states that feel like part of the experience, not interruptions",
        ],
      },
      {
        type: "heading",
        content: "Warm, organic color palettes",
      },
      {
        type: "paragraph",
        content:
          "There is a strong, sustained move toward warm and organic color — creams, terracottas, olive greens, and warm grays. After years of cold, clinical blues dominating SaaS and tech, brands are reaching for warmth as a way to feel more human and approachable.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=80",
        alt: "Warm color palette design",
        caption: "Warm palettes signal approachability and human-centered thinking",
      },
    ],
  },
]