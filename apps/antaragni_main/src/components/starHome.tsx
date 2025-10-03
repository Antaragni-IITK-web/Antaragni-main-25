"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import React, { useEffect, useState } from "react";
// Assuming '@repo/firebase' and '@repo/store' types/imports are correct
import { doc, getSingleDoc } from "@repo/firebase";
import { useStore } from "@repo/store";
import { Freehand } from "next/font/google";
import "swiper/css";
const freehand = Freehand({
  weight: "400",
  subsets: ["latin"],
});


// Interface for the processed item data
interface Item {
  imageSrc: string;
  redirectUrl?: string;
}

// Renamed for better convention, though 'Hello' is acceptable
const StarCard = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setLoading } = useStore();
  // Using a more generic type for rawData if 'doc' is not strictly defined
  // Assuming 'doc' from '@repo/firebase' has a structure where data property exists
  const [rawData, setRawData] = useState<doc | null>(null);
  const [items, setItems] = useState<Item[]>([]); // Corrected variable name to lowercase 'items'

  // --- Data Fetching Effect ---
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getSingleDoc(
          "WebContentsNew",
          "applandingpagenew"
        );
        setRawData(data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setLoading]);

  // --- Data Processing Effect ---
  useEffect(() => {
    if (rawData) {
      // Assuming rawData.data is an array of objects
      const details = rawData.data as any[] | undefined;

      const processedItems: Item[] =
        details
          ?.filter((d) => d.vertical?.content === "Discover More")
          .map((c) => ({
            redirectUrl: c.link?.content,
            imageSrc: c.pic?.content?.url,
          })) || [];

      setItems(processedItems); // Corrected function call to 'setItems'
    }
  }, [rawData]);

  return (
     <div title="Attraction" className="bg-[#101621] flex flex-col items-center">
       <h2 className={`${freehand.className} text-5xl md:text-6xl font-bold text-[#D9C06C] m-2 pt-20`}>
            Star Attractions
          </h2>
    <div className="w-full mx-auto my-10 md:my-20 lg:h-[600px] h-[300px] overflow-hidden">
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        grabCursor={true}
        modules={[Autoplay]}
        loop={true}
        breakpoints={{
          0: {
            // 👈 mobile first
            slidesPerView: "auto",
          },
          640: {
            // 👈 sm breakpoint
            slidesPerView: 3,
          },
        }}
        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
        onInit={(swiper) => setCurrentSlide(swiper.realIndex)}
        className="rounded-2xl"
      >
        {/* Corrected the variable name from 'prcocessedItems' to 'items' and used map to iterate over the 'items' array. */}
        {items.map((item, idx) => (
             <a href={item.redirectUrl || "#"}>
          <SwiperSlide
            key={item.imageSrc + idx} // Used a more stable key (imageSrc + index)
            className="max-w-[70%] sm:max-w-full" // 👈 mobile: 90%, sm+: normal
          >
            <div
              className={`transition-all duration-500 flex items-center justify-center h-full ${
                currentSlide === idx
                  ? "opacity-100 scale-105"
                  : "opacity-50 scale-90 relative "
              }`}
            >
              <div
                className={`absolute w-[100%] h-[100%] rounded-2xl bg-[#d2d2d200] ${
                  currentSlide !== idx ? "backdrop-blur-[4px]" : ""
                } `}
              ></div>

                <img
                  src={item.imageSrc}
                  alt={`Slide ${idx + 1}`}
                  className="w-full h-[200px] overflow-hidden sm:h-fit object-cover rounded-2xl"
                />

            </div>
          </SwiperSlide>
          </a>
        ))}
      </Swiper>

    </div>
    </div>
  );
};

export default StarCard; // Exporting the renamed component