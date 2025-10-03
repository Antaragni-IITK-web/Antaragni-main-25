"use client";

import { useRef } from "react";
import Image from "next/image";
import Aftermovies from "@/components/aboutHome";
import Gallery from "@/components/galleryHome";
import Hello from "@/components/starHome";
import heroImage from "../../assets/home.png";
import title from "../../assets/title.png";
import Footer from "@/components/footer";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const LandingPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Headings
  const themeHeadingRef = useRef<HTMLHeadingElement>(null);
  const wizardDarkHeadingRef = useRef<HTMLHeadingElement>(null);
  const wizardLightHeadingRef = useRef<HTMLHeadingElement>(null);

  // Texts
  const themeTextRef = useRef<HTMLParagraphElement>(null);
  const wizardDarkTextRef = useRef<HTMLParagraphElement>(null);
  const wizardLightTextRef = useRef<HTMLParagraphElement>(null);

  // Containers (for slide-in effect)
  const themeBoxRef = useRef<HTMLDivElement>(null);
  const wizardDarkBoxRef = useRef<HTMLDivElement>(null);
  const wizardLightBoxRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    (async () => {
      const Splitting = (await import("splitting")).default;
      await import("splitting/dist/splitting.css");

      const animateChars = (target: HTMLElement | null) => {
        if (!target) return;
        const results = Splitting({ target, by: "chars" });
        const chars = results[0]?.chars;
        if (chars) {
          gsap.from(chars, {
            scrollTrigger: {
              trigger: target,
              start: "top 80%",
              end: "bottom 70%",
              scrub: 1,
            },
            opacity: 0,
            y: 30,
            stagger: 0.03,
            ease: "power2.out",
          });
        }
      };

      animateChars(themeTextRef.current);
      animateChars(wizardDarkTextRef.current);
      animateChars(wizardLightTextRef.current);
    })();

    // Headings simple fade + rise
    gsap.from(
      [themeHeadingRef.current, wizardDarkHeadingRef.current, wizardLightHeadingRef.current],
      {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.3,
      }
    );

    // Slide-in for the whole container boxes
    const slideIn = (target: HTMLElement | null, direction: "left" | "right") => {
      if (!target) return;
      gsap.from(target, {
        scrollTrigger: {
          trigger: target,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        x: direction === "left" ? -200 : 200,
        duration: 1,
        ease: "power3.out",
      });
    };

    slideIn(themeBoxRef.current, "left");
    slideIn(wizardDarkBoxRef.current, "right");
    slideIn(wizardLightBoxRef.current, "left");
  }, { scope: containerRef });

  return (
    <>
      <div ref={containerRef} className="relative h-[430vh] lg:h-[530vh]">
        {/* Background image */}
        <Image
          src={heroImage}
          alt="Background"
          fill
          className="object-cover object-center h-full -z-10 brightness-75"
          priority
        />

        {/* Overlay content container */}
        <div className="relative w-full h-full text-white font-serif">
          {/* Title Image */}
          <div className="absolute w-full max-w-md left-1/2 -translate-x-1/2 top-[30vh] lg:top-[40vh]">
            <Image
              src={title}
              alt="Top image"
              width={900}
              height={600}
              className="w-full h-auto rounded-lg drop-shadow-[0_0_20px_rgba(255,215,0,0.7)]"
            />
          </div>

          {/* First Text Div */}
          <div
            ref={themeBoxRef}
            className="absolute left-1/2 -translate-x-1/2 top-[120vh] lg:top-[165vh] w-full max-w-2xl text-center rounded-lg p-6 bg-black/60 backdrop-blur-sm border border-yellow-400/30 shadow-xl"
          >
            <h2
              ref={themeHeadingRef}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.6)]"
            >
              Theme
            </h2>
            <p
              ref={themeTextRef}
              className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed"
            >
              Beneath October’s restless skies, Antaragni rises once more—its flame unbroken through sixty radiant years.
              <br /><br />
              From the mists of time, two eternal figures emerge: the wizard of light, weaving brilliance and creation, and the master of shadow, conjuring chaos and doubt. Their duel is timeless, and Antaragni becomes their battlefield.
              <br /><br />
              Here, art is magic. Every beat, every step, every verse is a spell cast in this eternal war. Performers do not just take the stage—they step into legend, channeling the fire within.
              <br /><br />
              High above watches Kanreki, the silent scribe of sixty cycles. Keeper of the tale, it whispers not in words but in omens—sparks passed from one era to the next.
              <br /><br />
              This year, the fire does not return. It renews. And the battle of light and shadow begins again.
            </p>
          </div>

          {/* Second Text Div */}
          <div
            ref={wizardDarkBoxRef}
            className="absolute left-1/2 -translate-x-1/2 top-[250vh] lg:top-[330vh] w-full max-w-2xl text-center rounded-lg p-6 bg-black/60 backdrop-blur-sm border border-yellow-400/30 shadow-xl"
          >
            <h2
              ref={wizardDarkHeadingRef}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.6)]"
            >
              Wizard of Darkness
            </h2>
            <p
              ref={wizardDarkTextRef}
              className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed"
            >
              The Wizard of Darkness is the embodiment of chaos and doubt. Cloaked in violet shadows, he conjures illusions, twisting harmony into discord and testing every spark of creation. His power is not mere destruction but challenge—the storm that forces light to burn brighter. In his presence, performers confront their fears and rise above them, turning every act into a triumph of fire against the void.
            </p>
          </div>

          {/* Third Text Div */}
          <div
            ref={wizardLightBoxRef}
            className="absolute left-1/2 -translate-x-1/2 top-[370vh] lg:top-[480vh] w-full max-w-2xl text-center rounded-lg p-6 bg-black/60 backdrop-blur-sm border border-yellow-400/30 shadow-xl"
          >
            <h2
              ref={wizardLightHeadingRef}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.6)]"
            >
              Wizard of Light
            </h2>
            <p
              ref={wizardLightTextRef}
              className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed"
            >
              The Wizard of Light embodies brilliance, creation, and renewal. Draped in radiant robes and wielding a staff of dawn, he channels Antaragni’s eternal flame into symphonies of dance, music, and verse. Each gesture weaves golden runes into living art, igniting the stage with hope and inspiration. Wherever he stands, shadows retreat, and imagination finds its purest form. He is the spark that transforms performance into legend.
            </p>
          </div>
        </div>
      </div>

      <Aftermovies />
      <Gallery />
      <Hello />
      <Footer />
    </>
  );
};

export default LandingPage;




// "use client"; // if using Next.js App Router

// import Aftermovies from "@/components/aboutHome";
// import { useEffect, useRef, useState } from "react";

// // import Aftermovies from '@/components/aboutHome';
// import Gallery from '@/components/galleryHome';
// import Hello from '@/components/starHome';
// // === Scroll-Driven Fullscreen Video ===
// // • Scroll down → video plays forward
// // • Scroll up → video plays backward
// // • Video always covers the screen (no empty space)
// // • Video placed in public folder as /video.mp4

// export default function LandingPage() {
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const [speed] = useState<number>(0.001); // seconds per pixel
//   const lastScrollTopRef = useRef<number>(0);
//   const [videoEnded, setVideoEnded] = useState(false);

//   // Scroll listener
//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.pause(); // make sure not autoplaying

//     const onScroll = () => {
//       if (!v || !Number.isFinite(v.duration)) return;

//       const now =
//         window.scrollY || document.documentElement.scrollTop || 0;
//       const last = lastScrollTopRef.current;
//       const deltaPx = now - last;
//       lastScrollTopRef.current = now;

//       if (deltaPx === 0) return;

//       const dt = deltaPx * speed;
//       let t = (v.currentTime || 0) + dt;
//       if (t < 0) t = 0;
//       if (t > v.duration) t = v.duration;
//       v.currentTime = t;
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [speed]);

//   // Allow page scrolling; only freeze during video if desired
//   useEffect(() => {
//     const original = document.body.style.overflow;
//     if (!videoEnded) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = original || "";
//     }
//     return () => {
//       document.body.style.overflow = original || "";
//     };
//   }, [videoEnded]);

//   // Wheel event to control video time
//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;

//     const onWheel = (e: WheelEvent) => {
//       if (!Number.isFinite(v.duration)) return;
//       const delta = e.deltaY; // positive = scroll down
//       const dt = delta * speed;
//       let t = (v.currentTime || 0) + dt;
//       if (t < 0) t = 0;
//       if (t > v.duration) t = v.duration;
//       v.currentTime = t;
//     };

//     window.addEventListener("wheel", onWheel, { passive: true });
//     return () => window.removeEventListener("wheel", onWheel);
//   }, [speed]);

//   return (
//     <div className="w-screen">
//       <section className="h-screen overflow-hidden">
//         <video
//           ref={videoRef}
//         className="object-cover"
//           style={{ width: "100vw", height: "100vh" }}
//           src="/videos/landing.mp4"
//           muted
//           playsInline
//           controls={false}
//           onEnded={() => setVideoEnded(true)}
//         />
//       </section>
//     </div>
//   );
// }
