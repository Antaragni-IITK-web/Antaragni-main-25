// components/MediaCard.tsx
"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface MediaCardProps {
    title: string;
    description: string;
    image: string;
    link: string;
    direction:string;
}

const MediaCard: React.FC<MediaCardProps> = ({ title, description, image, link, direction }) => {
    const cardRef = useRef<HTMLDivElement>(null);


    return (
        <div
            ref={cardRef}
            className={`bg-white/10 flex flex-col items-between  ${ direction == "left" ? "-rotate-10" : "rotate-10" }    hover:rotate-0 rounded-lg shadow-lg border border-gray-300/50 backdrop-blur-lg p-4  w-70 cursor-pointer transition-transform`}
        >
            <div>
                <h2 className="text-2xl font-semibold mb-2 text-center">{title}</h2>
                <img src={image} alt={title} className="w-full h-35 object-contain mb-[5%]" />

            </div>

            <div>
                <p className="text-xl text-white-600 my-3 text-center">{description}</p>
                <a href={link} className="flex justify-center">
                    <button className=" cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg">
                        View More
                    </button>
                </a>

            </div>
        </div>
    );
};

export default MediaCard;