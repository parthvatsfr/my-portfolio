import React, { useRef } from "react";
import StackIcon from "tech-stack-icons";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const headingsRef = useRef([]);
  const cardsRef = useRef([]);

  headingsRef.current = [];
  cardsRef.current = [];

  const addHeading = (el) => {
    if (el && !headingsRef.current.includes(el)) headingsRef.current.push(el);
  };

  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) cardsRef.current.push(el);
  };

  useGSAP(
    () => {
      gsap.from(headingsRef.current, {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });

      const cleanups = cardsRef.current.map((card) => {
        const enter = () =>
          gsap.to(card, {
            y: -10,
            scale: 1.08,
            duration: 0.35,
            ease: "power3.out",
          });

        const leave = () =>
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.35,
            ease: "power3.out",
          });

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);

        return () => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
        };
      });

      const refresh = () => ScrollTrigger.refresh();
      const t = setTimeout(refresh, 500);
      window.addEventListener("load", refresh);

      return () => {
        cleanups.forEach((fn) => fn());
        clearTimeout(t);
        window.removeEventListener("load", refresh);
      };
    },
    { scope: sectionRef },
  );

  const iconClass = `
    h-24 w-24
    sm:h-28 sm:w-28
    md:h-32 md:w-32
    lg:h-36 lg:w-36
    xl:h-40 xl:w-40
    2xl:h-44 2xl:w-44
    p-4
    bg-white
    rounded-2xl
    cursor-pointer
    will-change-transform
  `;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="bg-[#080808] w-full min-h-screen py-10 overflow-hidden"
    >
      {/* Main Heading */}
      <div className="about-animate mb-12 mt-4 sm:mb-14 md:mb-16 lg:mb-20">
        <h1 className="text-[clamp(3.5rem,12.5vw,12rem)] text-white mx-4 sm:mx-8 md:mx-12 lg:mx-20 xl:mx-24 font-semibold leading-[0.8] tracking-[-0.085em]">
          technical skills
        </h1>
      </div>

      <div className="mx-3 sm:mx-6 md:mx-10 lg:mx-14 xl:mx-20">
        {/* Design */}
        <h1
          ref={addHeading}
          className="text-white font-semibold p-4 sm:p-6 lg:p-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl -mt-4 sm:-mt-6 md:-mt-8 lg:-mt-10"
        >
          design
        </h1>

        <div className="flex flex-wrap justify-start gap-3 sm:gap-4 px-4 sm:px-6 lg:px-10">
          <div ref={addCard}>
            <StackIcon className={iconClass} name="photoshop" />
          </div>
        </div>

        {/* Development */}
        <h1
          ref={addHeading}
          className="text-white font-semibold p-4 sm:p-6 lg:p-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          development
        </h1>

        <div className="flex flex-wrap justify-start gap-3 sm:gap-4 p-4 sm:p-6 lg:p-10 -mt-4 sm:-mt-6 md:-mt-9 lg:-mt-12">
          <div ref={addCard}>
            <StackIcon className={iconClass} name="js" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="typescript" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="react" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="redux" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="tailwindcss" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="gsap" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="github-actions" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="nodejs2" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="expressjs" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="mongodb" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="git" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="github" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="java" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="docker" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="postgresql" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="redis" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="nginx" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="vitest" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="zod" />
          </div>
          <div ref={addCard}>
            <StackIcon className={iconClass} name="linux" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
