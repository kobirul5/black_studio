const projects = [
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1534528741775-53994a69daeb" },
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1497366754035-f200968a6e72" },
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1494438639946-1ebd1d20bf85" },
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1523275335684-37898b6baf30" },
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1519608487953-e999c86e7455" },
  { title: "Rivertel", type: "Webflow Templates", image: "photo-1498050108023-c5249f4df085" },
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
            <article className={`gallery-card ${index % 3 === 1 ? "sm:translate-y-8" : ""}`} key={project.title}>
              <div
                aria-label={`${project.title} project preview`}
                className="gallery-image"
                role="img"
                style={{ backgroundImage: `url(https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1200&q=85)` }}
              >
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
