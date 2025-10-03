"use client";
import React, { useEffect, useState } from "react";
import { doc, getSingleDoc } from "@repo/firebase"; 
import { useStore } from "@repo/store"; 
import { Freehand } from "next/font/google";

const freehand = Freehand({
  weight: "400",
  subsets: ["latin"],
});

interface GalleryItem {
  imageSrc: string;
  redirectUrl?: string; 
  year?: string;        
}

const Gallery = () => {
  const { setLoading } = useStore();
  const [rawData, setRawData] = useState<doc | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);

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


  useEffect(() => {
    if (rawData) {
      const details = rawData.data as any[] | undefined; 

      const processedItems: GalleryItem[] = details
        ?.filter((d) => d.vertical?.content === "Gallery")
        .map((c) => ({
          redirectUrl: c.link?.content,
          imageSrc: c.pic?.content?.url, 
          year: c.year?.content,
        })) || [];

      setGalleryItems(processedItems);
    }
  }, [rawData]);

  if (galleryItems.length < 6) {
      return (
          <div className="text-center p-10">

              {galleryItems.length === 0 ? "No gallery items found or insufficient data." : "Loading..."}
          </div>
      );
  }
  const [img1, img2, img3, img4, img5, img6] = galleryItems;

  return (
    <div title="Gallery" className="bg-[#101621] flex flex-col items-center">
       <h2 className={`${freehand.className} text-5xl md:text-6xl font-bold text-[#D9C06C] m-2 pt-20`}>
            Gallery
          </h2>
      <div className="bg-[#101621] p-6 rounded-lg max-w-7xl mx-5 mb-[5%]">
        <div className="mt-8 px-4 grid grid-cols-2 gap-3 lg:gap-10 mb-8">
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-3 lg:gap-10">

            <div className="w-full">

              <img
                className="w-full h-[400px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img1.imageSrc} 
                alt="Gallery Image 1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 lg:gap-5">
              <img
                className="w-full h-[154px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img2.imageSrc} 
                alt="Gallery Image 2"
              />
              <img
                className="w-full h-[154px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img3.imageSrc} 
                alt="Gallery Image 3"
              />
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 flex flex-col gap-3 lg:gap-10">
            <div className="grid grid-cols-2 gap-3 lg:gap-5">
              <img
                className="w-full h-[154px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img4.imageSrc} 
                alt="Gallery Image 4"
              />
              <img
                className="w-full h-[154px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img5.imageSrc} 
                alt="Gallery Image 5"
              />
            </div>
            <div className="w-full">
              <img
                className="w-full h-[400px] rounded-[16px] border-2 border-primary/30 overflow-hidden object-cover border border-[#D9C06C] bg-white/5 backdrop-blur-sm shadow-xl"
                src={img6.imageSrc} 
                alt="Gallery Image 6"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;