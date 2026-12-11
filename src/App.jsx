import Lanyard from "./components/Lanyard";

import frontImage from "./assets/front.png";
import backImage from "./assets/back.png";

import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <>
      <main className="relative min-h-[100svh] w-full overflow-hidden bg-[#080808] text-white flex flex-col">
        {/* Hero Heading */}
        <section className="relative z-10 w-full px-5 pt-10 sm:px-10 sm:pt-14 lg:px-16 lg:pt-16">
          <h1 className="text-[clamp(2.5rem,7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
            BUILDING DIGITAL
          </h1>

          <h1 className="text-[clamp(2.5rem,7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
            EXPERIENCE
          </h1>

          <p className="mt-5 ml-1 text-sm sm:text-lg lg:text-2xl text-neutral-400 tracking-wide">
            Full Stack Software Developer
          </p>
        </section>

        {/* Lanyard Area */}
        <section className="absolute inset-0 z-20 pointer-events-none">
          <div className="relative h-full w-full pointer-events-auto">
            <Lanyard
              frontImage={frontImage}
              backImage={backImage}
              strapImage="/band.png"
              imageFit="cover"
              cardColor="#ffffff"
              orientation="portrait"
              finish="matte"
              cornerRadius={0.3}
              size={0.57}
              anchor="center"
              strapLength={0.5}
              strapColor="#111111"
              strapWidth={0.65}
              metal="silver"
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.5}
              interactive
              intro
            />
          </div>
        </section>

        {/* Developer Name */}
        <section className="relative z-30 mt-auto w-full px-5 pb-8 sm:px-10 sm:pb-12 lg:px-16 lg:pb-14 pointer-events-none">
          <div className="flex flex-col items-end">
            <h2 className="text-right text-[clamp(2rem,6vw,6rem)] font-bold leading-none tracking-[-0.05em]">
              Parth Sharma
            </h2>
          </div>
        </section>
      </main>

      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
};

export default App;
