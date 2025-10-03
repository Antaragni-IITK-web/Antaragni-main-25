"use client";

import { useState, useEffect, useRef } from "react";
import { getSingleDoc } from "@/config/firebaseFirestore";
import { Freehand } from "next/font/google";
import Image from "next/image";

const freehand = Freehand({
  subsets: ["latin"],
  weight: "400",
});

// Helper to unwrap Firestore fields
function unwrapField(field: any): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  if (typeof field === "object" && "content" in field) return field.content;
  if (typeof field === "object" && "ref" in field) return field.ref;
  if (typeof field === "object" && "url" in field) return field.url;
  return "";
}

interface Sponsor {
  category: { content: string };
  name: string;
  logo: string;
  description: string;
  weblink?: string;
}

export default function Sponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Marketing");
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const amount = windowWidth > 800 ? 3 : 2; // columns based on screen width

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        const data = await getSingleDoc("WebContentsNew", "sponsorsnew");
        if (data && data.data) {
          const cleaned = data.data.map((s: any) => ({
            ...s,
            name: unwrapField(s.name),
            logo: unwrapField(s.img?.content?.url) || unwrapField(s.logo),
            description:
              unwrapField(s.desc?.content) || unwrapField(s.description),
            category: { content: unwrapField(s.category?.content ?? s.category) },
            weblink: unwrapField(s.weblink),
          }));
          setSponsors(cleaned);
          setLoading(false);
        }
      } catch (e) {
        console.error("Error fetching sponsors:", e);
      }
    };
    fetchSponsors();
  }, []);

  if (loading) {
    return <div className="text-white text-center pt-20">Loading...</div>;
  }

  const mediaSponsors = sponsors.filter((s) => s.category.content === "Marketing");
  const eventSponsors = sponsors.filter((s) => s.category.content === "Events");
  const MnPSponsors = sponsors.filter((s) => s.category.content === "MnP");

  const getCurrentSponsors = () => {
    switch (activeTab) {
      case "Marketing":
        return mediaSponsors;
      case "Events":
        return eventSponsors;
      case "MnP":
        return MnPSponsors;
      default:
        return mediaSponsors;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c0b26] to-[#1a1440] flex flex-col items-center">
      <h1
        className={`${freehand.className} text-center text-5xl sm:text-6xl text-white mb-6 mt-5
        [text-shadow:0_0_15px_rgba(255,192,203,0.8),0_0_30px_rgba(255,192,203,0.4)]`}
      >
        Our Sponsors
      </h1>

      <div className="flex justify-center space-x-4 mb-10">
        {["Marketing", "Events", "MnP"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-lg transition-transform duration-300
              ${
                activeTab === tab
                  ? "bg-[#FF8888] text-white neon-border scale-105"
                  : "glass text-[#FF8888] hover:text-white hover:scale-110"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <SponsorSlotMachine sponsors={getCurrentSponsors()} numReels={amount} />
    </div>
  );
}

/* ------------------------------------------------------ */
/* ------------------ Slot Machine ---------------------- */
/* ------------------------------------------------------ */

interface SponsorSlotMachineProps {
  sponsors: Sponsor[];
  numReels: number;
}

const SponsorSlotMachine: React.FC<SponsorSlotMachineProps> = ({ sponsors, numReels }) => {
  if (sponsors.length === 0) {
    return <div className="text-white text-center">No sponsors available</div>;
  }

  const groups: Sponsor[][] = Array.from({ length: numReels }, () => []);
  sponsors.forEach((sponsor, index) => {
    groups[index % numReels].push(sponsor);
  });
  // Ensure each reel has exactly the same number of items by padding
  const targetPerReel = Math.ceil(sponsors.length / numReels);
  for (let i = 0; i < groups.length; i++) {
    while (groups[i].length < targetPerReel) {
      groups[i].push({
        category: { content: "" },
        name: "",
        logo: "",
        description: "",
        weblink: "#",
      });
    }
  }

  return (
    <div className="flex w-full gap-5 ">
      {groups.map((group, reelIndex) => (
        <Reel key={reelIndex} sponsors={group} numReels={numReels} />
      ))}
    </div>
  );
};

interface ReelProps {
  sponsors: Sponsor[];
  numReels: number;
}




const Reel: React.FC<ReelProps> = ({ sponsors, numReels }) => {
  const visibleItems = 3;
  const itemHeight = 240;

  const extendedSponsors = [...sponsors, ...sponsors, ...sponsors];
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Jump to the middle copy on mount for seamless looping
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const singleSpan = sponsors.length * itemHeight;
    el.scrollTop = singleSpan; // start at middle block
  }, [sponsors.length]);

  // Auto-scroll logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    interval = setInterval(() => {
      const el = containerRef.current;
      if (!el) return;
      el.scrollBy({ top: itemHeight, behavior: "smooth" });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Handle manual scroll + resume auto after 2s idle
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const scrollTop = el.scrollTop;
    const centerIndex = Math.round(scrollTop / itemHeight);
    setActiveIndex(centerIndex % extendedSponsors.length);

    // Seamless loop: when we pass the end of the 2nd block, jump back by one block
    const singleSpan = sponsors.length * itemHeight;
    const lowerBound = 0;
    const upperBound = singleSpan * 2;
    if (scrollTop >= upperBound) {
      el.scrollTop = scrollTop - singleSpan;
    } else if (scrollTop <= lowerBound) {
      el.scrollTop = scrollTop + singleSpan;
    }
  };

  return (
    <div
      className="relative glass rounded-xl neon-border overflow-hidden flex-1 min-w-0 w-full"
      style={{ height: `${itemHeight * visibleItems}px` }}
    >
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex flex-col overflow-y-scroll scroll-smooth snap-y snap-mandatory
                   [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ height: `${itemHeight * visibleItems}px` }}
      >
        {extendedSponsors.map((sponsor, idx) => {
          const sponsorLink = sponsor.weblink || "#";
          const isActive = idx === activeIndex +1;

          return (
            <a
              key={idx}
              href={sponsorLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full px-4 flex-shrink-0 flex flex-col items-center justify-start
                          border-b border-gray-500 transition-transform duration-500 ease-in-out
                          snap-start cursor-pointer
                          ${
                            isActive
                              ? "scale-100 opacity-100"
                              : "scale-75 opacity-70"
                          }`}
              style={{
                height: `${itemHeight}px`,
                minHeight: `${itemHeight}px`,
              }}
            >
              {sponsor.logo ? (
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  width={180}
                  height={120}
                  className="object-contain mb-2 w-[180px] h-[120px]"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="mb-2 w-[180px] h-[120px]" />
              )}
              <p className="text-xl text-center font-semibold w-full truncate sm:whitespace-normal sm:line-clamp-2 text-[#FF8888]">
                {sponsor.name}
              </p>
              <p className="text-md text-center break-words font-semibold w-full sm:line-clamp-3 text-[#FF8888]">
                {sponsor.description}
              </p>
            </a>
          );
        })}
      </div>
    </div>
  );
};




