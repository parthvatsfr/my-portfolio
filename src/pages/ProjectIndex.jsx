import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    number: "01",
    name: "WEBLOOM",
    category: "AI WEBSITE BUILDER",
    year: "2026",
    description: "Turning ideas into websites with artificial intelligence.",
    stack: "React / Node.js / Docker / AI",
    image: "/images/webloom.png",
    link: "#",
  },
  {
    number: "02",
    name: "PAYFLOW",
    category: "PAYMENT INFRASTRUCTURE",
    year: "2026",
    description: "A scalable multi-vendor commerce and payment platform.",
    stack: "PostgreSQL / Prisma / Express",
    image: "/images/payflow.png",
    link: "#",
  },
  {
    number: "03",
    name: "LINKFORGE",
    category: "URL MANAGEMENT",
    year: "2025",
    description: "URL shortening, custom aliases and real-time analytics.",
    stack: "Node.js / MongoDB / Redis",
    image: "/images/linkforge.png",
    link: "#",
  },
  {
    number: "04",
    name: "TEAMSYNC",
    category: "COLLABORATION",
    year: "2026",
    description: "A collaborative workspace for modern engineering teams.",
    stack: "Next.js / Socket.io / Database",
    image: "/images/teamsync.png",
    link: "#",
  },
  {
    number: "05",
    name: "COGNIFY AI",
    category: "ARTIFICIAL INTELLIGENCE",
    year: "2026",
    description: "An intelligent application powered by AI experiences.",
    stack: "React / Node.js / AI",
    image: "/images/cognify.png",
    link: "#",
  },
];

const ProjectIndex = () => {
  const sectionRef = useRef(null);
  const previewRef = useRef(null);
  const previewImageRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const activeRef = useRef(null);

  const [active, setActive] = useState(null);
  const [mobileActive, setMobileActive] = useState(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray(".project-index-row");

      gsap.from(".project-index-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(rows, {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-index-list",
          start: "top 85%",
        },
      });

      gsap.set(previewRef.current, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.8,
        opacity: 0,
      });

      const moveX = gsap.quickTo(previewRef.current, "x", {
        duration: 0.65,
        ease: "power3.out",
      });

      const moveY = gsap.quickTo(previewRef.current, "y", {
        duration: 0.65,
        ease: "power3.out",
      });

      sectionRef.current.movePreview = (e) => {
        mousePosition.current = { x: e.clientX, y: e.clientY };
        moveX(e.clientX);
        moveY(e.clientY);
      };

      sectionRef.current.showPreview = (project) => {
        if (activeRef.current === project.number) return;

        activeRef.current = project.number;
        setActive(project.number);

        const image = previewImageRef.current;

        gsap.killTweensOf(image);

        image.src = project.image;

        gsap.fromTo(
          image,
          {
            scale: 1.3,
            opacity: 0,
            filter: "blur(12px)",
          },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
          },
        );

        gsap.to(previewRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
        });
      };

      sectionRef.current.hidePreview = () => {
        activeRef.current = null;
        setActive(null);

        gsap.to(previewRef.current, {
          opacity: 0,
          scale: 0.85,
          duration: 0.35,
          ease: "power2.in",
        });
      };
    },
    { scope: sectionRef },
  );

  const handleEnter = (project) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      sectionRef.current?.showPreview(project);
    }
  };

  const handleMouseMove = (e) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      sectionRef.current?.movePreview(e);
    }
  };

  const handleLeave = () => {
    sectionRef.current?.hidePreview();
  };

  const toggleMobile = (project) => {
    setMobileActive((current) =>
      current === project.number ? null : project.number,
    );
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      className="relative min-h-screen overflow-hidden bg-[#080808] px-5 py-28 text-white sm:px-10 lg:px-20 lg:py-36"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        {/* Header */}
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="project-index-heading mb-7 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#c5ff5c]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                Portfolio / Selected work
              </span>
            </div>

            <h2 className="project-index-heading text-6xl font-medium tracking-[-0.08em] sm:text-8xl lg:text-[120px]">
              Projects<span className="text-[#c5ff5c]">.</span>
            </h2>
          </div>

          <div className="project-index-heading max-w-[260px] pb-3">
            <p className="text-sm leading-7 text-white/40">
              A selection of digital experiences, experiments and products built
              with curiosity and code.
            </p>
          </div>
        </div>

        {/* List heading */}
        <div className="mb-5 grid grid-cols-[40px_1fr_auto] items-center gap-5 border-b border-white/15 pb-4 text-[9px] uppercase tracking-[0.22em] text-white/30 sm:grid-cols-[55px_1fr_120px]">
          <span>NO.</span>
          <span>PROJECT NAME</span>
          <span className="text-right">YEAR</span>
        </div>

        {/* Projects */}
        <div className="project-index-list">
          {projects.map((project) => {
            const isActive = active === project.number;
            const isMobileActive = mobileActive === project.number;

            return (
              <div
                key={project.number}
                onMouseEnter={() => handleEnter(project)}
                className={`project-index-row group relative border-b border-white/15 transition-colors duration-500 ${
                  isActive ? "border-white/40" : ""
                }`}
              >
                <div className="grid grid-cols-[40px_1fr_auto] items-center gap-5 py-8 sm:grid-cols-[55px_1fr_120px] sm:py-10">
                  <span
                    className={`text-xs transition-colors duration-500 ${
                      isActive ? "text-[#c5ff5c]" : "text-white/30"
                    }`}
                  >
                    {project.number}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleMobile(project)}
                    aria-expanded={isMobileActive}
                    className="flex min-w-0 items-center justify-between gap-3 text-left"
                  >
                    <span
                      className={`break-words text-[clamp(1.8rem,6.5vw,6rem)] font-medium leading-none tracking-[-0.07em] transition-all duration-500 ${
                        isActive || isMobileActive
                          ? "translate-x-2 text-white"
                          : "text-white/45 group-hover:translate-x-2 group-hover:text-white"
                      }`}
                    >
                      {project.name}
                    </span>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-all duration-500 sm:h-7 sm:w-7 ${
                        isActive || isMobileActive
                          ? "rotate-45 text-[#c5ff5c]"
                          : "text-white/30 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                      }`}
                    />
                  </button>

                  <span className="text-right text-xs text-white/30">
                    {project.year}
                  </span>
                </div>

                {/* Mobile project details */}
                <div
                  className={`grid transition-all duration-500 md:hidden ${
                    isMobileActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-[60px]">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="aspect-[16/10] w-full rounded-lg object-cover"
                      />

                      <p className="mt-5 text-[10px] tracking-[0.2em] text-[#c5ff5c]">
                        {project.category}
                      </p>

                      <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                        {project.description}
                      </p>

                      <p className="mt-4 text-xs text-white/30">
                        {project.stack}
                      </p>

                      <a
                        href={project.link}
                        className="mt-5 inline-flex items-center gap-2 text-xs text-white"
                      >
                        Explore project <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Desktop hidden metadata */}
                <div
                  className={`hidden overflow-hidden transition-all duration-500 md:block ${
                    isActive ? "max-h-20 pb-6 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="flex justify-between pl-[75px] text-[10px] uppercase tracking-[0.16em] text-white/40">
                    <span>{project.category}</span>
                    <span>{project.stack}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex flex-col justify-between gap-4 text-[10px] tracking-[0.2em] text-white/30 sm:flex-row">
          <span>END OF SELECTED WORK</span>
          <span>MORE EXPERIMENTS COMING SOON ↗</span>
        </div>
      </div>

      {/* Cursor-following image */}
      <div
        ref={previewRef}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[350px] overflow-hidden rounded-xl opacity-0 shadow-2xl md:block lg:w-[420px]"
      >
        <div
          ref={imageWrapperRef}
          className="relative aspect-[4/3] overflow-hidden"
        >
          <img
            ref={previewImageRef}
            src={projects[0].image}
            alt="Selected project preview"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default ProjectIndex;
