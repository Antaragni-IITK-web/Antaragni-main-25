'use client';

import React, { useState, useEffect } from 'react';
import { getSingleDoc } from '@/config/firebaseFirestore';
import ContactCard from '@/components/ContactCard';
import SideBar from '@/components/SideBar';
import { Freehand } from "next/font/google";

const freehand = Freehand({
  subsets: ["latin"],
  weight: "400",
});

interface Pic {
  ref: string;
  url: string;
}

interface TeamMember {
  Id: string;
  Name: string;
  Vertical: string;
  Email?: string;
  Phone?: string;
  LinkedIn?: string;
  Instagram?: string;
  Facebook?: string;
  Pic?: Pic;
}

const CoreTeamPage = () => {
  const [coreTeam, setCoreTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCoreTeam = async () => {
    try {
      const data = await getSingleDoc('WebContents', 'coreTeam');
      if (data && data.data) {
        setCoreTeam(data.data as TeamMember[]);
        setLoading(false);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCoreTeam();
  }, []);

  const sections = [
    { id: "t2", title: "Events & Competitions" },
    { id: "t3", title: "Marketing" },
    { id: "t4", title: "Media & Publicity" },
    { id: "t5", title: "Show Management" },
    { id: "t6", title: "Finance" },
    { id: "t7", title: "Public Relations" },
    { id: "t8", title: "Security" },
    { id: "t9", title: "Design" },
    { id: "t10", title: "Web & App" },
    { id: "t1", title: "Festival Coordinators", match: "Festival Coordinator" },
  ];

  return (
    <div className="min-h-screen bg-[#0c0b26] bg-fixed text-gray-200 pt-25 relative">


      <div className="absolute inset-0  pointer-events-none"></div>

      <div className="relative flex">
        <div className="hidden md:block md:w-1/4 lg:w-1/5 ml-5 fixed h-full">
          <SideBar />
        </div>

        <div className="flex-1 p-6 md:p-10 w-full md:ml-[25%] lg:ml-[20%] relative z-10">
          <h1
            className={`${freehand.className} text-center text-6xl sm:text-7xl font-extrabold
                        text-white mb-12
                        [text-shadow:0_0_20px_rgba(255,192,203,0.9),0_0_40px_rgba(255,192,203,0.5)]`}
          >
            OUR CORE TEAM
          </h1>

          {sections.map((section) => (
            <div key={section.id} className="mb-20 text-center">
              <h2
                id={section.id}
                className="text-4xl font-extrabold mb-8 
                           bg-gradient-to-r from-gray-400 via-gray-100 to-gray-400 
                           bg-clip-text text-transparent drop-shadow-lg
                           [text-shadow:0_1px_0_rgba(255,255,255,0.4)]"
              >
                {section.title}
              </h2>

              <div className="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-6 justify-items-center justify-center">
                {coreTeam
                  .filter(
                    (member) =>
                      member.Vertical === (section.match || section.title)
                  )
                  .map((member, index) => (
                    <div
                      key={index}
                      className="w-full max-w-xs text-center 
                                 transform transition-all hover:scale-105 hover:shadow-xl 
                                 rounded-2xl  p-4"
                    >
                      <ContactCard member={member} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoreTeamPage;