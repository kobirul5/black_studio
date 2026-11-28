import Image from "next/image";

const projects = [
  { title: "Rivertel", type: "Webflow Templates", image: "/appImage/game%20app.png" },
  { title: "Rivertel", type: "Webflow Templates", image: "/appImage/webflow%20template.png" },
  { title: "Rivertel", type: "Webflow Templates", image: "/appImage/mobile%20app.png" },
  { title: "Rivertel", type: "Webflow Templates", image: "/appImage/shopify.png" },
];
const projectDescription = "Simplified communication with user-focused telecom interface design.";

export default function ProjectGallerySection() {
  return (
    <section className="bg-[#111111] text-white" id="work">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="section-heading">
          <div>
            <p className="eyebrow text-white/45">Featured Work</p>
            <h2 className="display-heading mt-4 max-w-2xl">Become Powerful Digital<br />Experiences</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-white/50">Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.</p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5">
          {projects.map((project, index) => (
            <article className={`gallery-card ${index % 3 === 1 ? "sm:translate-y-8" : ""}`} key={`${project.title}-${index}`}>
              <div
                aria-label={`${project.title} project preview`}
                className="gallery-image relative"
                role="img"
              >
                <Image
                  alt={`${project.title} project preview`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  src={project.image}
                />
                <span aria-hidden="true" className="gallery-arrow">↗</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <h3 className="text-sm font-medium">{project.title} <span className="text-white/45">/2025</span><span className="mt-1 block text-xs font-normal text-white/50">{projectDescription}</span></h3>
                <span className="text-xs text-white/45">{project.type}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
