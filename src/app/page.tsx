import ProjectCard from "@/components/ProjectCard";
import ExperienceCard from "@/components/ExperienceCard";
import agStudiosThumb from "@/images/ag-studios.png";
import pawsomeStaycationThumb from "@/images/pawsomestaycation.png";
import workflowThumb from "@/images/seo-workflow.png";

const experienceData = [
  {
    date: "2025 DEC - 2026 JUN",
    title: "SEO Intern / AI Solutions Developer • Azadea",
    description:
      "Built a full-stack AI platform using Antigravity and DataForSEO APIs to automate bilingual marketing workflows, including metadata optimization, blog and caption generation, and product descriptions, cutting manual execution time from days to minutes. I also optimized organic search visibility for brands like Decathlon, Kiko Milano, and Punt Roma through technical audits, keyword research, and SEO/GEO strategies, and built Python scripts to automate GSC/GA4 data extraction for search performance and competitor analysis.",
    tags: ["Python", "Antigravity", "DataForSEO API", "SEO", "GEO", "GSC", "GA4", "Semrush", "Screaming Frog", "Yext"],
  },
];

const projectsData = [
  {
    date: "2025 DEC - 2026 JUN",
    title: "Full-Stack Developer • SEO Workflow",
    description: "Built a scalable internal marketing workspace automating high-volume SEO workflows and cross-channel content generation for global brands. Architected a decoupled Next.js frontend for dynamic data visualization and file mapping, connected to a FastAPI backend using Celery and Redis to safely orchestrate long-running AI generation and bulk web-scraping tasks on Google Cloud Run.",
    tags: ["Next.js", "Python", "FastAPI", "Redis", "Supabase", "Docker", "GCR", "Vercel"],
    image: workflowThumb,
    url: "https://seo-workflow-app-a2fn.vercel.app/",
  },
  {
    date: "2026 JUN - PRESENT",
    title: "Web Developer • AG Studios",
    description: "Building an art portfolio & web store with Next.js and TypeScript, using Sanity CMS for drag-and-drop content editing and Stripe for checkout. Designed in Figma and implemented a custom horizontal scroll-snap gallery with Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Stripe", "Figma"],
    url: "https://youtu.be/2WNYmHx20J8",
    image: agStudiosThumb,
  },
  {
    date: "2024 SEPT - 2025 JAN",
    title: "Web Developer / Digital Outreach • PawsomeStaycation",
    description: "Launched a portfolio site, driving at least 50% increase in customer inquiries through a combination of website promotion and digital marketing efforts, such as branding and social media profile renewal.",
    tags: ["HTML", "CSS", "JavaScript", "Figma", "Canva"],
    url: "https://www.pawsomestaycation.site/",
    image: pawsomeStaycationThumb,
  },
  {
    date: "2024 SEPT - DEC",
    title: "Full stack Developer • Distributed Social Network",
    description: "I developed a full-stack decentralized social network using Django, handling the back end API, front-end interface, and deployment. The project's core challenge was enabling distributed communication for features like posting and following across multiple nodes.",
    tags: ["Django", "RestfulAPIs", "PostgreSQL", "JavaScript", "JSON", "Heroku"],
    url: "https://github.com/vinuaravindh/social-distribution",
  }, 
  {
    date: "2024 JUNE - 2025 JAN",
    title: "Digital Marketing & Branding • Positive Supports for Parents",
    description:"Increased Instagram followers by 300% in 3 months through high-performing media campaigns. Designed branding materials and launched a professional website using Squarespace.",
    tags: ["Squarespace", "WordPress", "Canva", "DaVinci Resolve", "Riverside"],
    url: "https://www.positivesupportsforparents.com/",
  },
  {
    date: "2023 JAN - APRIL",
    title: "Android App Developer / Scrum Master • QR Game",
    description: "I led a team of six in building a QR code hunting game, similar to Pokémon Go, using Java and Firebase. As the project manager and lead developer, I implemented core features like geolocation, tracking with Google Maps and a real-time leaderboard.",
    tags: ["Android Studio", "Java", "JUnit", "Git", "Firebase", "Google Maps API"],
    url: "https://github.com/CMPUT301W23T56/notConstraintLayout",
  },
];

export default function Home() {
  return (
        <main className="py-12 lg:py-20">
          <section id="about" className="mb-16 md:mb-24 text-[#97a7bb]">
            <p className="text-[17px] leading-relaxed">
              I&apos;m a developer who likes bringing ideas to life through clean, functional interfaces. I really enjoy the process of shaping a product from the ground up, from brainstorming to the moment it starts working as intended. The balance of design and engineering keeps me engaged, especially when collaborating with others who share the same focus and curiosity.
            </p>
            <p className="mt-6 text-[17px] leading-relaxed">
              I just graduated from the <b>University of Alberta</b> with my B.Sc. in Computing Science. For me, the best part was taking what we learned in class and using it in hands-on team projects. That&apos;s what really helped me build up my technical skills and learn how to work with others on tricky projects. It was the perfect mix of theory and practice to get me ready for my career.
            </p>
            <p className="mt-6 text-[17px] leading-relaxed">
              When I&apos;m not coding, I&apos;m usually enjoying art in some form, especially music, movies, and novels. Lately, I&apos;ve been listening to a lot of Indie Rock and reading books by Blake Crouch. To stay active, I&apos;m either at the gym, hiking, running, or playing paddle tennis. My favourite hobby, though, is cooking, especially when I get to share the food with others!
            </p>
          </section>

          <section id="experience" className="mb-16 md:mb-24">
            <h3 className="text-lg font-bold uppercase text-white tracking-widest mb-8">EXPERIENCE</h3>

            <div>
              {experienceData.map((experience) => (
                <ExperienceCard key={experience.title} {...experience} />
              ))}
            </div>
          </section>

          <section id="projects">
            <h3 className="text-lg font-bold uppercase text-white tracking-widest mb-8">PROJECTS</h3>

            <div>
              {projectsData.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>
          <section id="contact" className="mb-16 md:mb-24">
            <h3 className="text-lg font-bold uppercase text-white tracking-widest mb-3">
              CONTACT
            </h3>
            <p className="mt-2 text-[17px] text-gray-400 leading-relaxed">
              I&apos;m currently open to new opportunities and collaborations.
              Whether you have a question or just want to say hi, my inbox is
              always open, and I&apos;ll get back to you as soon as I can!
            </p>
            <a 
              href="mailto:vinuaravindh@gmail.com"
              className="inline-block mt-5 text-sky-300 bg-sky-900/60 px-4 py-2 rounded-full text-md font-medium hover:bg-sky-800/60 transition-colors duration-300"
            >
              Get In Touch
            </a>
          </section>
        </main>
  );
}
