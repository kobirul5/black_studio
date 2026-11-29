import Image from "next/image";
import CircularRevealSection from "@/components/landing/CircularRevealSection";

const projects = [
  { title: "Face to Face", type: "Webflow Template", image: "/become/1.jpg" },
  { title: "Works", type: "Webflow Template", image: "/become/2.jpg" },
  { title: "TQA", type: "Webflow Template", image: "/become/3.jpg" },
  { title: "Mobile App", type: "Webflow Template", image: "/become/4.jpg" },
  { title: "Mobile Experience", type: "Webflow Template", image: "/become/5.jpg" },
  { title: "Oasis Tech Pack", type: "Webflow Template", image: "/become/6.jpg" },
  { title: "Seen", type: "Webflow Template", image: "/become/7.jpg" },
  { title: "Asset Defense", type: "Webflow Template", image: "/become/8.png" },
];
const projectDescription = "Simplified communication with user-focused telecom interface design.";

export default function ProjectGallerySection() {
  return (
    <CircularRevealSection bgColor="#111111" id="work">
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="section-heading">
            <div>
              <p className="eyebrow text-white/45">Featured Work</p>
              <h2 className="display-heading mt-4 max-w-2xl">Become Powerful Digital<br />Experiences</h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-white/50">Explore a selection of projects where strategy, creativity, and thoughtful design come together to help ambitious brands stand out and grow.</p>
          </div>
          <div className="featured-work-grid mt-10">
            {projects.map((project, index) => (
              <article
                className={`featured-work-card ${index % 2 === 1 ? "featured-work-card-info-top" : ""}`}
                key={`${project.title}-${index}`}
              >
                <div className="featured-work-info">
                  <div>
                    <h3>{project.title} <span>/2025</span></h3>
                    <p>{projectDescription}</p>
                  </div>
                  <span className="featured-work-type">{project.type}</span>
                </div>
                <div className="gallery-image relative">
                  <Image
                    alt={`${project.title} project preview ${index + 1}`}
                    className="object-cover"
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    src={project.image}
                  />
                  <span aria-hidden="true" className="gallery-arrow">↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </CircularRevealSection>
  );
}
