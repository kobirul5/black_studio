import CircularRevealSection from "@/components/landing/CircularRevealSection";

const featuredProjects = [
  {
    name: "Arcade After Hours",
    category: "Game · Brand world",
    description: "A new identity and digital universe for a new generation of players.",
    image: "photo-1535223289827-42f1e9919769",
    tone: "violet",
  },
  {
    name: "Everyday, in motion",
    category: "Mobile app · Product design",
    description: "Making the everyday money moves feel a little less ordinary.",
    image: "photo-1512941937669-90a1b58e7e9",
    tone: "blue",
  },
  {
    name: "Better by nature",
    category: "Digital · E-commerce",
    description: "A calmer, more considered online home for good everyday rituals.",
    image: "photo-1602143407151-7111542de6e8",
    tone: "green",
  },
];

export default function FeaturedWorkSection() {
  return (
    <CircularRevealSection bgColor="#000000" id="work">
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work · 2022—2025</p>
            <h2 className="display-heading mt-4">A few things we&apos;ve<br className="hidden sm:block" /> put into the world.</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-neutral-500">Different challenges, shared ambition: make something people actually feel.</p>
        </div>

        <div className="mt-10 space-y-4">
          {featuredProjects.map((project, index) => (
            <article className="work-row" key={project.name}>
              <div className={`project-visual project-visual-${project.tone}`}>
                <div
                  aria-label={`${project.name} creative project`}
                  className="project-image"
                  role="img"
                  style={{ backgroundImage: `url(https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1400&q=85)` }}
                />
                <span className="project-counter">0{index + 1} / 03</span>
                <span aria-hidden="true" className="project-arrow">↗</span>
              </div>
              <div className="work-copy">
                <p className="eyebrow text-neutral-400">{project.category}</p>
                <h3 className="mt-4 text-3xl leading-[.98] font-medium tracking-[-.065em] sm:text-5xl">{project.name}</h3>
                <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-500">{project.description}</p>
                <a className="text-link mt-7" href="#project-gallery">View project index <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </CircularRevealSection>
  );
}
