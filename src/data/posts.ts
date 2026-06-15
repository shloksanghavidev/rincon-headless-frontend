export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
  readTime: string;
  featured?: boolean;
}

export const mockPosts: BlogPost[] = [
  {
    id: "headless-wordpress-nextjs",
    title: "Migrating to Headless WordPress with Next.js & Cloudflare",
    excerpt: "Discover the architectural shift that decouples your content management from your presentation layer for unmatched performance and scalability.",
    content: "Decoupling WordPress and utilizing Next.js as the frontend allows you to retain the familiar content editing experience of WordPress while leveraging the power, security, and developer experience of a modern React framework. In this article, we explore how to configure GraphQL, set up webhooks, and deploy to Cloudflare Pages for a global, sub-millisecond edge hosting setup.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    date: "June 15, 2026",
    tags: ["WordPress", "Next.js", "Cloudflare", "Jamstack"],
    author: {
      name: "Siddharth Mehta",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "6 min read",
    featured: true
  },
  {
    id: "tailwind-v4-guide",
    title: "Embracing Tailwind CSS v4.0: CSS-First Design Systems",
    excerpt: "Tailwind CSS v4.0 introduces a brand new compilation engine, CSS-first configuration, and native cascade layer support. Here is how to upgrade.",
    content: "Tailwind CSS v4.0 is a ground-up rewrite that does away with javascript-based config files. Everything is now configured directly in your global CSS file using standard CSS variables and directives. This brings immense speedups to builds and aligns Tailwind closer than ever to modern CSS standards.",
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    date: "June 12, 2026",
    tags: ["CSS", "Tailwind", "Design System"],
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "4 min read"
  },
  {
    id: "cloudflare-pages-edge-functions",
    title: "Unlocking Peak Performance with Cloudflare Pages & Edge Rules",
    excerpt: "Run dynamic API endpoints and middleware directly at the edge, reducing latency to virtually zero for users around the globe.",
    content: "Cloudflare Pages now natively supports Next.js Edge runtime. This means your Next.js API routes, middleware, and SSR routes are executed within Cloudflare's edge network, closer to your users. Say goodbye to cold starts and high latency, and hello to instantaneous loading times.",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    date: "June 08, 2026",
    tags: ["Cloudflare", "Serverless", "Performance"],
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "5 min read"
  },
  {
    id: "glassmorphism-ui-aesthetics",
    title: "Designing Glassmorphism: The Art of Translucent UI Elements",
    excerpt: "A deep dive into using backdrop-filters, subtle borders, and color contrasts to craft modern, layered interfaces that feel tactile.",
    content: "Glassmorphism is a popular design trend that mimics the look of frosted glass. By combining backdrop-filter with light borders, soft drop shadows, and high-contrast gradients, you can create interfaces with exceptional depth and visual hierarchy that pop on both light and dark mode backgrounds.",
    coverImage: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?auto=format&fit=crop&w=800&q=80",
    date: "June 05, 2026",
    tags: ["Design", "CSS", "UI/UX"],
    author: {
      name: "Aisha Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "3 min read"
  },
  {
    id: "nextjs-app-router-data-fetching",
    title: "Mastering Next.js App Router Data Fetching Patterns",
    excerpt: "Learn the difference between Server Actions, async Server Components, and client-side SWR fetches to build optimized data flows.",
    content: "Next.js App Router changes how we think about data fetching. Server Components allow you to fetch data directly within your markup, reducing the need for client-side fetches. However, mixing static data, dynamic routes, and revalidation requires a firm understanding of the cache mechanism.",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    date: "May 28, 2026",
    tags: ["Next.js", "React", "TypeScript"],
    author: {
      name: "Siddharth Mehta",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "8 min read"
  },
  {
    id: "web-vitals-inp-optimization",
    title: "Optimizing Interaction to Next Paint (INP) for Real-World Speed",
    excerpt: "INP is now an official Core Web Vital. Discover how to identify input delay, processing time, and presentation delay to boost your scores.",
    content: "Interaction to Next Paint (INP) measures a page's responsiveness to user input. To optimize it, we must ensure that JavaScript tasks do not block the main thread. We can achieve this by breaking up long tasks, utilizing CSS transitions for instant visual feedback, and deferring non-critical scripts.",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    date: "May 22, 2026",
    tags: ["Performance", "JavaScript", "SEO"],
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "7 min read"
  },
  {
    id: "headless-cms-graphql-benefits",
    title: "Why GraphQL is the Perfect Bridge for Headless Content Management",
    excerpt: "Compare REST APIs and GraphQL for headless CMS setups, and see why query-driven content schemas lead to cleaner client code.",
    content: "When connecting Next.js to WordPress, REST APIs can often lead to over-fetching or under-fetching data. WPGraphQL allows you to fetch precisely the nodes and fields needed for a page, significantly reducing payload sizes and increasing the rendering speed of your static pages.",
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    date: "May 18, 2026",
    tags: ["WordPress", "GraphQL", "Jamstack"],
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "5 min read"
  },
  {
    id: "react-19-server-components",
    title: "React 19 Server Components: What Frontend Developers Need to Know",
    excerpt: "React 19 brings Server Actions, Document Metadata support, and new hooks directly into core. Let's see how it alters your daily coding workflows.",
    content: "With React 19 now standard in Next.js, features like Actions, server components, and resource loading are fully integrated. Developers can now utilize form actions natively, import stylesheets with load order guarantees, and manage document heads cleanly using the native title and meta tag support.",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    date: "May 10, 2026",
    tags: ["React", "JavaScript"],
    author: {
      name: "Aisha Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "6 min read"
  },
  {
    id: "dark-mode-color-contrast",
    title: "Designing Accessible Dark Themes: More Than Just Black and White",
    excerpt: "Unpack contrast ratios, color vibrations, and lighting elevations to make dark modes comfortable for reading and WCAG compliant.",
    content: "Creating a dark mode requires more than just inverting colors. Pure black (#000000) causes high visual strain when combined with bright white text. Instead, designers should use dark grays and deep slates, layer cards by elevation (using lighter shades for closer cards), and maintain adequate color contrast ratios.",
    coverImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80",
    date: "May 03, 2026",
    tags: ["Design", "CSS", "UI/UX"],
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "5 min read"
  },
  {
    id: "typescript-satisfies-operator",
    title: "Understanding TypeScript's 'satisfies' Operator for Rigid Schemas",
    excerpt: "Learn how 'satisfies' allows you to type-safe your object literals without losing specific type inference on keys and properties.",
    content: "The satisfies operator introduced in TypeScript 4.9 is one of the most powerful features for theme design and config configurations. It guarantees that an object matches a shape while preserving the exact types of the properties, preventing annoying type casting errors.",
    coverImage: "https://images.unsplash.com/photo-1516116211223-5c359a36298a?auto=format&fit=crop&w=800&q=80",
    date: "April 28, 2026",
    tags: ["TypeScript", "JavaScript"],
    author: {
      name: "Siddharth Mehta",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "4 min read"
  },
  {
    id: "cloudflare-cache-purge-webhooks",
    title: "Instant Cache Purging with WordPress and Cloudflare Webhooks",
    excerpt: "Learn how to hook into WordPress publish events to trigger automated Next.js rebuilds and Cloudflare CDN cache purges in real time.",
    content: "For headlessly hosted sites, keeping content fresh is paramount. By using headless WP plug-ins or custom actions, you can send webhooks to Cloudflare Pages to rebuild your static site instantly, and trigger cache invalidation for updated pages, providing an always-fresh site with static delivery speeds.",
    coverImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    date: "April 15, 2026",
    tags: ["WordPress", "Cloudflare", "Performance"],
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "5 min read"
  },
  {
    id: "css-container-queries",
    title: "Designing Truly Component-Driven UI with CSS Container Queries",
    excerpt: "Stop relying solely on viewport media queries. Container queries let your components adapt dynamically to their local parent layout.",
    content: "Container queries are a game changer for component libraries. A card component can change from a vertical list layout to a horizontal card layout depending on the width of the sidebar or grid cell it is placed inside. This opens up true design encapsulation for web developers.",
    coverImage: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?auto=format&fit=crop&w=800&q=80",
    date: "April 02, 2026",
    tags: ["CSS", "Design", "UI/UX"],
    author: {
      name: "Aisha Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
    },
    readTime: "4 min read"
  }
];
