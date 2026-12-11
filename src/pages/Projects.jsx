import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    id: "01",
    name: "Webloom",
    type: "AI Website Builder",
    description:
      "An AI-powered website builder that transforms natural language prompts into fully functional websites.",
    tech: "React · Node.js · Docker · AI",
    image: "../src/assets/webloom.png",
    year: "2026",
    link: "#",
  },
  {
    id: "02",
    name: "PayFlow",
    type: "Multi-vendor Platform",
    description:
      "A multi-vendor commerce platform built around secure payments, inventory management and order processing.",
    tech: "PostgreSQL · Prisma · Express",
    image: "../src/assets/payflow.png",
    year: "2026",
    link: "#",
  },
  {
    id: "03",
    name: "LinkForge",
    type: "URL Management",
    description:
      "A URL shortener with custom aliases, detailed analytics, authentication and background processing.",
    tech: "Node.js · MongoDB · Redis",
    image: "../src/assets/linkforge.png",
    year: "2026",
    link: "#",
  },
  {
    id: "04",
    name: "TeamSync",
    type: "Team Collaboration",
    description:
      "A collaborative engineering workspace for managing projects, tasks and team communication.",
    tech: "Next.js · TypeScript · Realtime",
    image: "../src/assets/teamsync.png",
    year: "2026",
    link: "#",
  },
];

function ProjectCard({ project, className = "" }) {
  return (
    <article className={`project-card group min-w-0 ${className}`}>
      <a
        href={project.link}
        aria-label={`View ${project.name}`}
        className="block"
      >
        {/* IMAGE */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#151515] sm:aspect-[16/10]">
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />

          <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-black opacity-0 transition-all duration-300 group-hover:opacity-100">
            ↗
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
              {project.type}
            </span>

            <span className="text-xs text-white/35">{project.year}</span>
          </div>

          <h3 className="text-3xl font-extrabold leading-none tracking-[-0.055em] text-white transition-colors duration-300 group-hover:text-white/65 sm:text-4xl lg:text-[42px]">
            {project.name}
          </h3>

          <p className="mt-3 max-w-[480px] text-sm leading-6 text-white/50">
            {project.description}
          </p>

          <p className="mt-4 text-[11px] font-medium tracking-wide text-white/35">
            {project.tech}
          </p>
        </div>
      </a>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".project-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="w-full bg-[#080808] px-5 py-24 text-white sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* SECTION HEADING */}
        <div className="about-animate mb-12 mt-4 sm:mb-14 md:mb-16 lg:mb-20">
          <h1 className="text-[clamp(3.5rem,12.5vw,12rem)] font-semibold leading-[0.8] tracking-[-0.085em]">
            selected work
          </h1>
        </div>

        {/* ASYMMETRIC PROJECT GRID */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-24">
          {/* WEBLOOM */}
          <ProjectCard
            project={projects[0]}
            className="lg:col-span-7 lg:col-start-1"
          />

          {/* PAYFLOW */}
          <ProjectCard
            project={projects[1]}
            className="lg:col-span-5 lg:col-start-8 lg:mt-36"
          />

          {/* LINKFORGE */}
          <ProjectCard
            project={projects[2]}
            className="lg:col-span-5 lg:col-start-2"
          />

          {/* TEAMSYNC */}
          <ProjectCard
            project={projects[3]}
            className="lg:col-span-7 lg:col-start-7 lg:mt-28"
          />
        </div>
      </div>
    </section>
  );
}
