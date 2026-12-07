export interface ProjectChallenge {
  title: string;
  description: string;
  solution: string;
  learned: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  image: string;
  gallery: string[];
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  serverGithubUrl?: string;
  challenges: ProjectChallenge[];
  futureImprovements: string[];
  featured?: boolean;
}

export const projects: Project[] = [

  {
    slug: "pizzahub",
    number: "01",
    title: "PizzaHub",
    category: "Full-Stack Pizza Ordering & Delivery Platform",
    tagline: "Order Fresh Pizza, Manage Menus & Grow Your Pizza Business",
    description:
      "A full-stack pizza ordering and delivery platform with customer, vendor, and admin roles, menu management, order processing, and premium vendor subscriptions.",
    longDescription:
      "PizzaHub is a full-stack pizza ordering and delivery platform built with Next.js, TypeScript, Express.js, and MongoDB. Customers can explore menus and place orders, vendors can manage their pizza menus and subscriptions, and administrators can manage platform activities. The platform also includes secure authentication, image uploads, and a responsive user interface.",
    problemStatement:
      "Small pizza businesses need an accessible digital platform to showcase menus, manage products, and receive customer orders. PizzaHub brings customers and vendors together through a centralized platform with role-based access and subscription-based vendor features.",
    image: "/assets/pizzahub.webp",
    gallery: ["/assets/pizzahub.webp"],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
      "Multer",
      "IMGBB",
      "Zod",
    ],
    features: [
      "Role-Based Authentication: Separate customer, vendor, and admin experiences with secure authentication and authorization.",
      "Pizza Ordering: Customers can browse pizza menus and place orders with Cash on Delivery support.",
      "Vendor Dashboard: Vendors can manage their pizza menus, products, and business activities.",
      "Subscription System: Stripe-powered vendor subscriptions with Free and Premium plans.",
      "Image Upload: Product image handling using Multer and IMGBB integration.",
      "Admin Management: Administrative controls for managing users and platform operations.",
      "Responsive Interface: Modern, responsive UI built with Next.js, Tailwind CSS, and shadcn/ui.",
    ],
    liveUrl: "https://pizzahub-client-blue.vercel.app/",
    githubUrl: "https://github.com/md-rakib-hasan1/pizzahub-client",
    serverGithubUrl: "https://github.com/md-rakib-hasan1/pizzahub-server",
    challenges: [
      {
        title: "Authentication and Role-Based Authorization",
        description:
          "Managing different user roles and protecting application resources across the frontend and backend.",
        solution:
          "Integrated Better Auth with JWT-based API authentication and role-aware access control for customer, vendor, and admin workflows.",
        learned:
          "Improved understanding of authentication flows, JWT verification, protected routes, and role-based authorization.",
      },
      {
        title: "Subscription and Payment Integration",
        description:
          "Supporting paid vendor subscriptions while keeping regular customer orders separate from subscription payments.",
        solution:
          "Integrated Stripe for vendor subscription payments while maintaining Cash on Delivery for customer pizza orders.",
        learned:
          "Learned how to structure payment workflows and separate subscription billing from regular order processing.",
      },
    ],
    futureImprovements: [
      "Real-time order tracking with live status updates.",
      "Customer reviews, ratings, and vendor feedback.",
      "Advanced sales analytics and reporting for vendors.",
      "Delivery partner management and location-based delivery tracking.",
    ],
    featured: true,
  },


  {
    slug: "kindora",
    number: "02",
    title: "Kindora",
    category: "Social Development & Community Events Platform",
    tagline: "Discover Events, Connect Communities & Create Positive Impact",
    description:
      "A full-stack community platform where users can discover, create, join, and manage social development events.",
    longDescription:
      "Kindora is a community-driven social development events platform built to connect people through meaningful initiatives. Users can discover upcoming events, create community activities, join events, manage their participation, and explore opportunities to make a positive impact. The platform includes authentication, event management, search and filtering, and responsive design.",
    problemStatement:
      "People often struggle to discover local community initiatives and find opportunities to participate in social development activities. Organizers also need a convenient way to publish events and manage participants. Kindora brings these activities together in one accessible platform.",
    image: "/assets/kindora.webp",
    gallery: ["/assets/kindora.webp"],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Better Auth",
      "MongoDB",
      "Express.js",
      "JWT Authentication",
    ],
    features: [
      "User Authentication: Email and password authentication with Google sign-in support.",
      "Event Discovery: Browse upcoming community events and explore detailed event information.",
      "Event Creation: Authenticated users can publish events with descriptions, locations, dates, categories, and images.",
      "Join Events: Users can join upcoming events and view participant information.",
      "Event Management: Event creators can update or delete their own events.",
      "Joined Events: View and manage events that users have joined.",
      "Search & Filtering: Find events using titles, descriptions, locations, and categories.",
      "Theme Support: Light and dark mode with a responsive interface.",
    ],
    liveUrl: "https://kindora-client-seven.vercel.app/",
    githubUrl: "https://github.com/md-rakib-hasan1/kindora-client",
    serverGithubUrl: "https://github.com/md-rakib-hasan1/kindora-server",
    challenges: [
      {
        title: "Event Management and User Permissions",
        description:
          "Managing event creation, participation, and ownership while ensuring users can manage their own events.",
        solution:
          "Implemented authenticated event workflows with ownership-aware update and delete operations.",
        learned:
          "Improved understanding of protected operations, user permissions, and full-stack CRUD architecture.",
      },
      {
        title: "Connecting Frontend and Backend Authentication",
        description:
          "Maintaining authenticated communication between the Next.js client and Express.js API.",
        solution:
          "Integrated Better Auth and JWT-based authentication to support secure API communication.",
        learned:
          "Gained practical experience with authentication integration and frontend-backend communication.",
      },
    ],
    futureImprovements: [
      "Real-time event notifications and participation updates.",
      "Event reviews, ratings, and community feedback.",
      "Interactive maps for discovering nearby community events.",
      "Advanced organizer analytics and event participation reports.",
    ],
    featured: false,
  },



  {
    slug: "bazar-dor",
    number: "03",
    title: "Bazar Dor",
    category: "Grocery Market Intelligence",
    tagline: "Bengali Daily Essential Grocery & Real-Time Price Platform",
    description:
      "A Bengali-focused grocery platform for exploring products, tracking daily market fluctuations, and comparing current and previous prices through a responsive interface.",
    longDescription:
      "Bazar Dor is an intuitive, bilingual market intelligence platform built specifically for consumers in Bangladesh. It tracks everyday commodities—from staple grains like Miniket and Nazir rice to fresh vegetables, fish, meat, dairy, and spices. The application empowers buyers with price transparency, dynamic percentage shifts, and categorized wet-market analytics.",
    problemStatement:
      "In wet markets (bazar) across Bangladesh, retail prices of daily essentials fluctuate rapidly due to seasonal shifts, transportation bottlenecks, and regional supply chain variations. Everyday buyers lack a reliable, centralized digital platform to check fair daily prices before visiting the market, often leading to overspending and arbitrary pricing.",
    image: "/assets/bazar-dor.webp",
    gallery: ["/assets/bazar-dor.webp"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Better Auth", "Lucide React"],
    features: [
      "Real-Time Price Ticker: Dynamic marquee banner highlighting today's market gainers and decliners with animated directional percentages.",
      "Essential Commodity Categorization: Fast navigation across 8 core food categories (Chal, Dal, Tel, Sobji, Mach, Mangsho, Dim-Dudh, Mosla) with Bengali typography.",
      "Price Difference Tracking: Clear comparison between today's rates and previous benchmarks per standard unit (kg, litre, dozen).",
      "User Authentication: Integrated with Better Auth for secure user registration and personalized price tracking.",
      "Mobile-First Design: Tailored for on-the-go browsing on smartphones in local market conditions.",
    ],
    liveUrl: "https://bazar-dor-phi-ebon.vercel.app/",
    githubUrl: "https://github.com/md-rakib-hasan1/Bazar-Dor",
    challenges: [
      {
        title: "Dynamic Bengali Numerals & Percentage Trend Calculations",
        description:
          "Formatting numbers with localized Bengali digits while calculating floating-point percentage increases and decreases accurately across hundreds of items.",
        solution:
          "Engineered clean formatting helpers that normalize mathematical differences into rounded percentages and convert them into Bengali number glyphs with positive/negative color tags.",
        learned:
          "Gained hands-on experience with internationalization (i18n), number formatting pipelines, and handling edge cases in client-side data parsing.",
      },
      {
        title: "Marquee Performance & Low-End Device Optimization",
        description:
          "A continuous animated ticker can quickly consume mobile GPU/CPU resources if implemented with heavy JavaScript loops.",
        solution:
          "Used hardware-accelerated CSS animations (transform: translate3d) and will-change: transform to keep animations smooth and 60fps even on entry-level Android devices.",
        learned:
          "Learned the value of CSS-first animation strategies over JavaScript interval-driven animations for high-frequency UI updates.",
      },
    ],
    futureImprovements: [
      "Crowdsourced price verification per wet market (e.g., Karwan Bazar vs Mirpur-1) with community trust ratings.",
      "Interactive 30-day historical price fluctuation graphs using lightweight canvas charting.",
      "Offline Progressive Web App (PWA) support with background sync for low-connectivity market visits.",
      "Personalized shopping list generator calculating total estimated basket cost based on current prices.",
    ],
    featured: true,
  },
  {
    slug: "fitlog",
    number: "04",
    title: "FitLog",
    category: "Workout Library & Routine Planner",
    tagline: "Dark, High-Performance Workout Companion & Routine Builder",
    description:
      "A workout library and fitness routine organizer designed to help athletes explore exercises, inspect muscle targets, and structure daily training plans.",
    longDescription:
      "FitLog is a dark-themed, gym-focused web application built to eliminate friction in workout planning. With a clean, athletic aesthetic and high-contrast typography, FitLog features 12+ foundational compound and isolation lifts spanning all major muscle groups, providing detailed timing, estimated calorie burn, and an interactive 'My Plan' builder.",
    problemStatement:
      "Gym-goers frequently experience lack of direction during training sessions, forgetting exercise variations, targeted muscle groups, or estimated set durations. Most workout apps are cluttered with aggressive paywalls, complicated social feeds, and excessive setup. FitLog solves this with an instant, distraction-free companion that lets users pick lifts, plan their session, and get to work.",
    image: "/assets/fitlog.webp",
    gallery: ["/assets/fitlog.webp"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Workout REST API", "Lucide React"],
    features: [
      "Targeted Exercise Library: Curated collection of 12+ foundational exercises spanning Chest, Back, Legs, Shoulders, Arms, and Core.",
      "Comprehensive Workout Metrics: Clear visibility into estimated duration (minutes), expected calorie burn (kcal), and rating scores.",
      "Interactive Plan Builder: Add exercises directly to your custom 'My Plan' with dynamic counter indicators in the navigation bar.",
      "Equipment & Muscle Badges: Immediate tags for required equipment (Barbell, Dumbbells, Pull-up Bar, Bodyweight) and primary/secondary muscle targets.",
      "High-Contrast Athletic Theme: Optimized dark theme with vivid neon lime highlights for easy viewing in harsh gym lighting.",
    ],
    liveUrl: "https://fit-log-delta-snowy.vercel.app/",
    githubUrl: "https://github.com/md-rakib-hasan1/fit-log",
    challenges: [
      {
        title: "Client State Synchronization Across Multiple Views",
        description:
          "Keeping the active workout plan count and saved state synchronized between individual workout cards, the header counter, and the dedicated 'My Plan' drawer.",
        solution:
          "Implemented React Context and state persistence patterns to centralize plan items and notify subscribed components whenever items are added or removed.",
        learned:
          "Mastered global state architecture in React and the nuances of avoiding unnecessary parent re-renders.",
      },
      {
        title: "Responsive Media & Layout Stability",
        description:
          "Displaying rich photography across varying card sizes without causing Cumulative Layout Shift (CLS) or visual distortion.",
        solution:
          "Applied Next.js Image optimization with defined aspect ratios and object-fit covers, backed by graceful loading skeleton placeholders.",
        learned:
          "Deepened practical understanding of Core Web Vitals, image preloading, and skeleton loading patterns.",
      },
    ],
    futureImprovements: [
      "Live set and repetition counter with built-in rest interval stopwatch and auditory cues.",
      "Weekly volume calculator analyzing sets per muscle group to prevent training imbalances.",
      "Custom exercise creation with personal notes, form tips, and personal record (PR) tracking.",
      "One-click routine export and sharing via URL parameters or PDF summary.",
    ],
    featured: false,
  },
  {
    slug: "dev-stack-builder",
    number: "05",
    title: "Dev Stack Builder",
    category: "Technology Stack Builder",
    tagline: "Interactive Developer Technology Stack Configurator & Visual Sandbox",
    description:
      "A React and TypeScript application that allows developers to explore software technologies, assemble custom tech stacks, and evaluate ecosystem compatibility.",
    longDescription:
      "Dev Stack Builder is an interactive developer tool designed to streamline technology evaluation. Whether kickstarting a personal side project or planning an enterprise architecture, developers can browse modern frontend frameworks, backend runtimes, databases, styling engines, and cloud platforms, adding and removing tools into a consolidated stack preview.",
    problemStatement:
      "Choosing the right technology stack for a new project is often tedious and fraught with compatibility doubts. Developers spend hours cross-referencing documentation, libraries, and boilerplates to determine which tools harmonize. Dev Stack Builder simplifies this exploratory phase with an interactive sandbox.",
    image: "/assets/dev-stack-builder.webp",
    gallery: ["/assets/dev-stack-builder.webp"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "DaisyUI", "Lucide React"],
    features: [
      "Categorized Technology Catalog: Explore frameworks, libraries, databases, and DevOps tools with concise role descriptions.",
      "Interactive Add/Remove Interface: Instant toggle mechanics to assemble and reorder your customized development stack.",
      "Category Counters & Summary: Live tally of selected frontend, backend, database, and styling technologies.",
      "Clean UI Ergonomics: Built with Tailwind CSS and DaisyUI components for crisp layout and accessible interactions.",
      "Lightning-Fast Execution: Powered by Vite with zero build-time friction and instant client interactivity.",
    ],
    liveUrl: "https://dev-stack-builder-rose.vercel.app/",
    githubUrl: "https://github.com/md-rakib-hasan1/dev-stack-builder",
    challenges: [
      {
        title: "State Tree Management for Multi-Category Selections",
        description:
          "Handling multi-selection states across distinct technology categories while supporting filtering, addition, removal, and duplicate prevention.",
        solution:
          "Designed a normalized state structure with TypeScript union types that encapsulates card selection states and supports clean immutable updates.",
        learned:
          "Enhanced proficiency in strict TypeScript data models, immutability best practices, and defensive coding.",
      },
      {
        title: "Tailwind and DaisyUI Component Composition",
        description:
          "Preventing CSS class conflicts between custom utility classes and DaisyUI pre-styled component abstractions.",
        solution:
          "Scoped theme definitions carefully and utilized precise Tailwind modifier classes to maintain consistent radii, focus states, and color hierarchy.",
        learned:
          "Learned effective techniques for harmonizing component libraries with tailored custom design systems.",
      },
    ],
    futureImprovements: [
      "Stack export to starter repository templates or npx terminal commands.",
      "Curated stack presets (e.g. Modern Full-Stack Next.js, MERN Stack, High-Throughput Microservices).",
      "Estimated setup complexity, learning curve index, and bundle size calculations for chosen stacks.",
      "Browser LocalStorage caching to save multiple named stacks across sessions.",
    ],
    featured: false,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};
