import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import profile from "../assets/aboutImg.png";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-animate", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen w-full overflow-hidden px-4 py-12 text-[#eeeae4] sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1650px] p-2 sm:p-5 md:p-7 lg:p-10">
        {/* Main heading */}
        <div className="about-animate mb-10 mt-4 sm:mb-14 md:mb-16 lg:mb-20">
          <h1 className="text-[clamp(3.5rem,12.5vw,12rem)] font-semibold leading-[0.8] tracking-[-0.085em]">
            about me
          </h1>
        </div>

        {/* Introduction and image */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-12">
          {/* Profile image */}
          <section className="mx-auto w-full max-w-[480px] shrink-0 lg:mx-0 lg:w-[40%] lg:max-w-none">
            <div className="aspect-square w-full overflow-hidden bg-white">
              <img
                className="h-full w-full object-cover object-center"
                src={profile}
                alt="Profile"
              />
            </div>
          </section>

          {/* About text */}
          <div className="about-animate mx-auto flex w-full flex-col gap-5 text-base font-normal leading-[1.65] text-white sm:gap-6 sm:text-lg md:text-xl lg:mx-0 lg:w-[60%] lg:text-xl lg:leading-[1.6] xl:text-2xl 2xl:text-3xl">
            <p>
              A developer who enjoys building digital products and understanding
              how things work behind the scenes. I'm interested in creating
              useful software, from full-stack applications to AI-powered
              projects.
            </p>

            <p>
              I've worked on projects involving Docker, CI/CD, Nginx and system
              design, and enjoy exploring the engineering that goes into
              building, deploying and maintaining applications.
            </p>

            <p>
              Currently, I'm focusing on Data Structures and Algorithms,
              improving my problem-solving abilities and strengthening my
              software engineering fundamentals. i'm always curious to learn
              something new and put it into practice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
