"use client"
import Image from "next/image";
import React from "react";
import { doc, getSingleDoc } from "@repo/firebase";
import { useEffect, useState } from "react";
import { useStore } from "@repo/store";
import { Freehand } from "next/font/google";

const freehand = Freehand({
  weight: "400",
  subsets: ["latin"],
});

interface AftermovieData {
  year: string;
  imageSrc: string;
  redirectUrl: string;
}

const initialTimelineData: AftermovieData[] = [];

const Aftermovies = () => {
  const { setLoading } = useStore();
  const [Data, setData] = useState<doc | null>(null);
  const [timelineData, setTimelineData] = useState<AftermovieData[]>(initialTimelineData);
  const [selectedYear, setSelectedYear] = useState<AftermovieData | undefined>(undefined);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getSingleDoc(
          "WebContentsNew",
          "applandingpagenew"
        );
        setData(data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setLoading]);


  useEffect(() => {
    if (Data) {

        const details = Data.data as any[] | undefined;
        const processedData: AftermovieData[] = details
            ?.filter((d) => d.vertical?.content === "Aftermovies")
            .map((c) => ({
                redirectUrl: c.link?.content,
                imageSrc: c.pic.content.url,
                year: c.year?.content
            })) || [];


        setTimelineData(processedData);

        if (processedData.length > 0) {
            setSelectedYear(processedData[processedData.length - 1]);
        }
    }
  }, [Data]);


  const handleYearClick = (data: AftermovieData) => {
    setSelectedYear(data);
  };

  if (!selectedYear) {
    return (
        <section className="text-white py-40 flex justify-center items-center bg-[#101621]">
            <p className="text-xl text-yellow-500">Loading...</p>
        </section>
    );
  }

  return (
    <section className=" text-white py-10 px-4 sm:px-[20%] md:px-[10%] bg-[#101621]" >
      <div className="grid md:grid-cols-3 gap-5 items-start m-5">
        <div>
          <h2 className={`${freehand.className} text-center text-5xl md:text-6xl font-bold text-[#D9C06C] mb-12`}>
            Aftermovies
          </h2>
          <a
            href={selectedYear.redirectUrl} 
            target="_blank"
            rel="noopener noreferrer"
            className="block cursor-pointer hover:opacity-90 transition-opacity mt-25"
          >
            <div className="border-2 w-[100%] md:w-[400px]  border-[#D9C06C] rounded-lg overflow-hidden shadow-lg">
              <img
                src={selectedYear.imageSrc} 
                alt={`Aftermovie ${selectedYear.year}`}

                className="" 
              />
            </div>
          </a>
          <p className="text-center text-sm mt-2 text-gray-400">
            Click the image to view the **{selectedYear.year}** Aftermovie
          </p>
        </div>


        {/* <div className="relative flex justify-center items-center py-4 mt-5 lg:mt-30">

          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-500 z-0 "></div>


          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-black border-2 border-white z-10"></div>

          <div className="pt-8">
            {timelineData.map((data, idx) => (
              <div key={idx} className="mb-6 relative flex justify-center items-center">

                <button
                  onClick={() => handleYearClick(data)}
                  className={`relative z-10 font-semibold px-6 py-2 rounded-lg text-lg tracking-wider transition-colors
                    ${selectedYear.year === data.year 
                        ? 'bg-[#D9C06C] text-black border-2 border-white scale-105' 
                        : 'bg-[#D9C06C] text-black/70 hover:bg-yellow-400' 
                    }`}
                >
                  {data.year}
                </button>
              </div>
            ))}
          </div>
        </div> */}

<div className="relative flex justify-center items-center py-4 mt-5 lg:mt-30">
  {/* Vertical line only visible on large screens */}
  <div className="hidden lg:block absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-500 z-0"></div>
  <div className="hidden lg:block absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-black border-2 border-white z-10"></div>

  {/* Timeline for large screens */}
  <div className="hidden lg:block pt-8">
    {timelineData.map((data, idx) => (
      <div
        key={idx}
        className="mb-6 relative flex justify-center items-center"
      >
        <button
          onClick={() => handleYearClick(data)}
          className={`relative z-10 font-semibold px-6 py-2 rounded-lg text-lg tracking-wider transition-colors
            ${
              selectedYear.year === data.year
                ? "bg-[#D9C06C] text-black border-2 border-white scale-105"
                : "bg-[#D9C06C] text-black/70 hover:bg-yellow-400"
            }`}
        >
          {data.year}
        </button>
      </div>
    ))}
  </div>

  {/* Horizontal buttons for small screens */}
  <div className="flex flex-wrap gap-4 justify-center items-center w-full lg:hidden">
    {timelineData.map((data, idx) => (
      <button
        key={idx}
        onClick={() => handleYearClick(data)}
        className={`font-semibold px-4 py-2 rounded-lg text-sm sm:text-base tracking-wider transition-colors
          ${
            selectedYear.year === data.year
              ? "bg-[#D9C06C] text-black border-2 border-white scale-105"
              : "bg-[#D9C06C] text-black/70 hover:bg-yellow-400"
          }`}
      >
        {data.year}
      </button>
    ))}
  </div>
</div>


        <div>
          <h2 className={`${freehand.className} text-5xl md:text-6xl font-bold text-[#D9C06C] mb-12`}>
            About Antaragni
          </h2>
          <p className="text-gray-300 leading-relaxed text-center text-xl">
           Antaragni - The Annual Cultural Festival Of IIT Kanpur Is One Of The Largest And Most Anticipated Festivals Throughout Asia. Translated Literally To The Fire Within, Everyone Associated Will Feel Inside. Continuing Its Rich Legacy Of 58 Years, Antaragni Combines The Zeal And Desire Of The Students Of IIT Kanpur And Across India To Showcase And Celebrate Their Amazing Cultural Talent As It Has Evolved To Be A Platform For Global Cultural Interaction Over The Years. It Has Been The Touchstone Of India's College Cultural Heritage.
          </p>
        </div>
      </div>

      <div className="flex justify-center flex-wrap mt-10 gap-20">
        {Array(7)
          .fill(0)
          .map((_, idx) => (
            <div key={idx} className="text-center">
              <p className="text-2xl font-bold text-[#D9C06C]">149+</p>
              <p className="text-xl">Corporates</p>
            </div>
          ))}
      </div>
    </section>
  );
};

export default Aftermovies;