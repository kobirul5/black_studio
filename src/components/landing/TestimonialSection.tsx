"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "Working with Black design transformed our digital presence completely. Their attention to nuanced interactions, clean layout architecture, and brand storytelling helped us scale our conversion rate by over 40% in just three months.",
    name: "Elena Rostova",
    role: "Head of Product, Veloce Labs · Stockholm, Sweden",
    image: "photo-1534528741775-53994a69daeb",
    video: "/studio-scroll-video.mp4",
  },
  {
    quote:
      "As a founder, finding the right creative team for our vision was a challenge until we discovered Black design. They quickly understood our needs, worked within our budget, and delivered thoughtful, high-quality designs with impressive speed and attention to detail.",
    name: "George El Nachar",
    role: "Founder, Trainmate · Dubai, United Arab Emirates",
    image: "photo-1500648767791-00dcc994a43e",
    video: "/studio-scroll-video.mp4",
  },
  {
    quote:
      "The aesthetic finesse and technical execution provided by Black Studio are rare to find. They bridged the gap between our high-concept branding ideas and a lightning-fast, high-converting digital product.",
    name: "Marcus Vance",
    role: "Chief Marketing Officer, Hyperion AI · San Francisco, USA",
    image: "photo-1507003211169-0a1dd7228f2d",
    video: "/studio-scroll-video.mp4",
  },
  {
    quote:
      "From discovery workshops to final delivery, the team treated our brand with immense care. They don't just design interfaces; they craft cohesive emotional experiences that deeply resonate with users.",
    name: "Sofia Al-Mansoor",
    role: "Creative Director, Lumina Retail · London, UK",
    image: "photo-1573496359142-b8d87734a5a2",
    video: "/studio-scroll-video.mp4",
  },
  {
    quote:
      "Black design studio is simply exceptional. Their agile workflow, clear communication, and obsession with typographic perfection made the entire redesign an absolute pleasure from start to finish.",
    name: "David Chen",
    role: "Co-Founder & CEO, Pulse Studio · Singapore",
    image: "photo-1522075469751-3a6694fb2f61",
    video: "/studio-scroll-video.mp4",
  },
];

function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <figure
      className="testimonial-card md:grid md:grid-cols-[minmax(220px,32%)_1fr]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative min-h-64 overflow-hidden rounded-xl sm:min-h-80">
        <video
          aria-label={item.name}
          className="absolute inset-0 h-full w-full object-cover"
          loop
          muted
          playsInline
          poster={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85`}
          preload="metadata"
          ref={videoRef}
          src={item.video}
        />
      </div>
      <div className="flex flex-col justify-between">
        <blockquote className="mt-6 max-w-2xl text-lg leading-[1.4] tracking-[-.025em] sm:text-xl md:mt-0">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-8">
          <span className="block text-sm font-semibold tracking-tight text-neutral-900">
            {item.name}
          </span>
          <span className="mt-1 block text-xs text-neutral-500">
            {item.role}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  const total = testimonials.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  };

  // Recalculate pixel offset dynamically to ensure the active card is centered in the container
  useEffect(() => {
    const updateOffset = () => {
      if (!containerRef.current || !trackRef.current) return;
      const slides = trackRef.current.children;
      if (!slides || !slides[currentIndex]) return;

      const containerWidth = containerRef.current.offsetWidth;
      const targetSlide = slides[currentIndex] as HTMLElement;
      const slideWidth = targetSlide.offsetWidth;
      const slideOffsetLeft = targetSlide.offsetLeft;

      // Center the active slide in the container
      const centerPos = slideOffsetLeft - (containerWidth / 2 - slideWidth / 2);
      setOffset(centerPos);
    };

    updateOffset();
    const timer = setTimeout(updateOffset, 50);
    window.addEventListener("resize", updateOffset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateOffset);
    };
  }, [currentIndex]);

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Testimonial</p>
          <h2 className="display-heading mt-4">
            What Makes Black design Different?
            <br />
            Discover what our clients have to say.
          </h2>
        </div>

        {/* Carousel Arrow Navigation */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Previous testimonial"
            className="carousel-control"
            onClick={handlePrev}
            type="button"
          >
            ←
          </button>
          <button
            aria-label="Next testimonial"
            className="carousel-control carousel-control-active"
            onClick={handleNext}
            type="button"
          >
            →
          </button>
        </div>
      </div>

      {/* Carousel Track Container */}
      <div className="testimonial-carousel-container mt-6 sm:mt-8" ref={containerRef}>
        <div
          className="testimonial-track"
          ref={trackRef}
          style={{
            transform: `translate3d(-${offset}px, 0, 0)`,
          }}
        >
          {testimonials.map((item, index) => {
            const isCenter = index === currentIndex;

            return (
              <div
                className={`testimonial-slide ${
                  isCenter ? "testimonial-slide-center" : "testimonial-slide-side"
                }`}
                key={`${item.name}-${index}`}
                onClick={() => !isCenter && setCurrentIndex(index)}
              >
                <TestimonialCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
