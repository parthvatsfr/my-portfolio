import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    number: "01",
    name: "Webloom",
    category: "AI Website Builder",
    description:
      "An AI-powered platform that transforms prompts into fully functional websites.",
    stack: ["React", "Node.js", "Docker", "AI"],
    image: "/images/webloom.png",
    year: "2026",
    link: "#",
  },
  {
    number: "02",
    name: "PayFlow",
    category: "Payment Platform",
    description:
      "A multi-vendor commerce platform with secure payments, inventory and role-based access.",
    stack: ["PostgreSQL", "Prisma", "Express"],
    image: "/images/payflow.png",
    year: "2026",
    link: "#",
  },
  {
    number: "03",
    name: "LinkForge",
    category: "URL Shortener",
    description:
      "A URL management platform featuring analytics, custom aliases and authentication.",
    stack: ["Node.js", "MongoDB", "Redis"],
    image: "/images/linkforge.png",
    year: "2026",
    link: "#",
  },
  {
    number: "04",
    name: "TeamSync",
    category: "Collaboration Tool",
    description:
      "A collaborative workspace for teams to manage projects, tasks and communication.",
    stack: ["Next.js", "TypeScript", "Realtime"],
    image: "/images/teamsync.png",
    year: "2026",
    link: "#",
  },
  {
    number: "05",
    name: "Cognify AI",
    category: "AI Application",
    description:
      "An AI-focused application built around practical intelligent workflows.",
    stack: ["React", "Node.js", "Prisma"],
    image: "/images/cognify.png",
    year: "2026",
    link: "#",
  },
];

export default function HorizontalProjects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;

      if (!section || !track) return;

      const media = gsap.matchMedia();

      media.add("(min-width: 900px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden bg-[#080808] text-white"
    >
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col justify-center px-5 py-24 sm:px-8 lg:px-16 lg:py-12">
        {/* HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-14">
          <div>
            <h2 className="text-4xl font-medium tracking-[-0.06em] sm:text-5xl lg:text-6xl">
              things I've built
            </h2>
          </div>
        </div>

        {/* PROJECTS VIEWPORT */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-full flex-col gap-6 lg:w-max lg:flex-row lg:gap-7"
          >
            {projects.map((project) => (
              <article
                key={project.number}
                className="group flex w-full min-w-0 flex-col lg:w-[420px] lg:shrink-0"
              >
                {/* IMAGE */}
                <a
                  href={project.link}
                  aria-label={`View ${project.name}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/10 bg-[#151515]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition duration-700 ease-out group-hover:scale-[1.035] group-hover:opacity-100"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-20" />

                  <div className="absolute left-4 top-4">
                    <span className="rounded-sm border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] tracking-wider text-white/80 backdrop-blur-sm">
                      {project.number}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-white group-hover:text-black">
                    ↗
                  </div>
                </a>

                {/* PROJECT INFORMATION */}
                <div className="flex flex-1 flex-col pt-5">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.17em] text-white/45">
                      {project.category}
                    </span>

                    <span className="text-xs text-white/35">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-[-0.04em] transition-colors duration-300 group-hover:text-white/65">
                    {project.name}
                  </h3>

                  <p className="mt-3 min-h-[52px] max-w-[390px] text-sm leading-6 text-white/45">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-white/10 px-2.5 py-1.5 text-[10px] tracking-wide text-white/55"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-white/10" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
            Personal projects / 2026
          </span>

          <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
            Built with curiosity
          </span>
        </div>
      </div>
    </section>
  );
}
