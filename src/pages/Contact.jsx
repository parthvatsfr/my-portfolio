import React from "react";

const Contact = () => {
  const email = "parthvatsfr@gmail.com";

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col overflow-hidden   px-8 py-10 text-white sm:px-14 sm:py-12 lg:px-20"
    >
      {/* Main content */}
      <div className="flex flex-1 flex-col items-center justify-center pb-20">
        <h2 className="text-center text-[clamp(3.5rem,8vw,7rem)] font-medium leading-none tracking-[-0.07em]">
          Let's talk
        </h2>

        <a
          href={`mailto:${email}`}
          className="group mt-12 max-w-full break-all text-center text-[clamp(1.5rem,4.5vw,4.5rem)] font-medium leading-tight tracking-[-0.055em] text-neutral-400 transition-colors duration-300 hover:text-white"
        >
          {email}
          <span className="ml-2 inline-block text-[0.5em] align-top transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
            ↗
          </span>
        </a>
      </div>

      {/* Bottom footer */}
      <footer className="flex w-full flex-col justify-end gap-10 sm:flex-row sm:items-end sm:justify-between">
        {/* Social links */}
        <div className="flex flex-col items-start gap-1 text-[11px] font-semibold uppercase leading-[1.3] tracking-wide text-white">
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-neutral-500"
          >
            Twitter
          </a>

          <a
            href="https://linkedin.com/in/parthh-sharma"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-neutral-500"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/parthxdev404"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-neutral-500"
          >
            GitHub
          </a>
        </div>

        {/* Copyright */}
        <p className="text-[11px] font-semibold uppercase tracking-wide text-white">
          © {new Date().getFullYear()} Parth Sharma
        </p>
      </footer>
    </section>
  );
};

export default Contact;
