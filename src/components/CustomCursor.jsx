import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useGSAP(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!dot || !ring || !label) return;

    const media = gsap.matchMedia();

    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set([dot, ring], {
          xPercent: -50,
          yPercent: -50,
          autoAlpha: 0,
        });

        gsap.set(label, { autoAlpha: 0 });

        const dotX = gsap.quickTo(dot, "x", {
          duration: 0.08,
          ease: "power3.out",
        });

        const dotY = gsap.quickTo(dot, "y", {
          duration: 0.08,
          ease: "power3.out",
        });

        const ringX = gsap.quickTo(ring, "x", {
          duration: 0.42,
          ease: "power3.out",
        });

        const ringY = gsap.quickTo(ring, "y", {
          duration: 0.42,
          ease: "power3.out",
        });

        let hasMoved = false;
        let activeTarget = null;

        const showCursor = (x, y) => {
          if (!hasMoved) {
            dotX(x, x);
            dotY(y, y);
            ringX(x, x);
            ringY(y, y);

            hasMoved = true;

            gsap.to([dot, ring], {
              autoAlpha: 1,
              duration: 0.25,
              overwrite: "auto",
            });
          } else {
            dotX(x);
            dotY(y);
            ringX(x);
            ringY(y);
          }
        };

        const moveCursor = (e) => {
          showCursor(e.clientX, e.clientY);
        };

        const enterTarget = (target) => {
          if (activeTarget === target) return;

          activeTarget = target;

          const cursorText = target.dataset.cursor || "";

          gsap.to(ring, {
            scale: cursorText ? 1.9 : 1.45,
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(dot, {
            scale: 0.5,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          });

          if (cursorText) {
            label.textContent = cursorText;

            gsap.to(label, {
              autoAlpha: 1,
              duration: 0.2,
              ease: "power2.out",
            });
          } else {
            gsap.to(label, {
              autoAlpha: 0,
              duration: 0.15,
            });
          }
        };

        const leaveTarget = () => {
          activeTarget = null;

          gsap.to(ring, {
            scale: 1,
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(dot, {
            scale: 1,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(label, {
            autoAlpha: 0,
            duration: 0.15,
          });
        };

        const handlePointerOver = (e) => {
          const target = e.target.closest(
            "a, button, [role='button'], [data-cursor]",
          );

          if (target) enterTarget(target);
        };

        const handlePointerOut = (e) => {
          const from = e.target.closest(
            "a, button, [role='button'], [data-cursor]",
          );

          const to = e.relatedTarget?.closest?.(
            "a, button, [role='button'], [data-cursor]",
          );

          if (from && from !== to) {
            if (to) {
              enterTarget(to);
            } else {
              leaveTarget();
            }
          }
        };

        const handleMouseDown = () => {
          gsap.to(ring, {
            scale: 0.8,
            duration: 0.15,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const handleMouseUp = () => {
          gsap.to(ring, {
            scale: activeTarget
              ? activeTarget.dataset.cursor
                ? 1.9
                : 1.45
              : 1,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const handleWindowLeave = () => {
          gsap.to([dot, ring], {
            autoAlpha: 0,
            duration: 0.2,
            overwrite: "auto",
          });
        };

        const handleWindowEnter = () => {
          if (hasMoved) {
            gsap.to([dot, ring], {
              autoAlpha: 1,
              duration: 0.2,
              overwrite: "auto",
            });
          }
        };

        document.body.classList.add("portfolio-cursor-active");

        window.addEventListener("pointermove", moveCursor);
        window.addEventListener("pointerdown", handleMouseDown);
        window.addEventListener("pointerup", handleMouseUp);
        window.addEventListener("pointerleave", handleWindowLeave);
        window.addEventListener("pointerenter", handleWindowEnter);

        document.addEventListener("pointerover", handlePointerOver);
        document.addEventListener("pointerout", handlePointerOut);

        return () => {
          document.body.classList.remove("portfolio-cursor-active");

          window.removeEventListener("pointermove", moveCursor);
          window.removeEventListener("pointerdown", handleMouseDown);
          window.removeEventListener("pointerup", handleMouseUp);
          window.removeEventListener("pointerleave", handleWindowLeave);
          window.removeEventListener("pointerenter", handleWindowEnter);

          document.removeEventListener("pointerover", handlePointerOver);
          document.removeEventListener("pointerout", handlePointerOut);
        };
      },
    );

    return () => media.revert();
  });

  return (
    <>
      <style>{`
        body.portfolio-cursor-active,
        body.portfolio-cursor-active a,
        body.portfolio-cursor-active button,
        body.portfolio-cursor-active [role="button"] {
          cursor: none !important;
        }

        body.portfolio-cursor-active input,
        body.portfolio-cursor-active textarea,
        body.portfolio-cursor-active [contenteditable="true"] {
          cursor: text !important;
        }

        .portfolio-cursor-dot,
        .portfolio-cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 99999;
          pointer-events: none;
          will-change: transform;
        }

        .portfolio-cursor-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fff;
        }

        .portfolio-cursor-ring {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.65);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.035);
          backdrop-filter: blur(2px);
        }

        .portfolio-cursor-label {
          color: #fff;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.08em;
          white-space: nowrap;
          pointer-events: none;
        }

        @media (pointer: coarse), (prefers-reduced-motion: reduce) {
          .portfolio-cursor-dot,
          .portfolio-cursor-ring {
            display: none !important;
          }
        }
      `}</style>

      <div ref={ringRef} className="portfolio-cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="portfolio-cursor-label" />
      </div>

      <div ref={dotRef} className="portfolio-cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CustomCursor;
