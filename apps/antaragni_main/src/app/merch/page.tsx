// app/merchandise/page.tsx (or the file shown in your screenshot)

"use client";

import { useState, useEffect } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import dynamic from 'next/dynamic';
import React from 'react';
import { Freehand } from "next/font/google";

const freehand = Freehand({
  weight: "400",
  subsets: ["latin"],
});


const TShirtCanvas = dynamic(() => import('../../components/Tshirt3d'), {
  ssr: false,

  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center text-gray-400 font-semibold border border-gray-700 rounded-lg bg-[#0c0b26]">
      Loading 3D Model...
    </div>
  ),
});

 

export default function Merchandise() {
  const prices: Record<string, string> = {
    XS : "₹399",
    S: "₹399",
    M: "₹399",
    L: "₹399",
    XL: "₹399",
  };

const [selectedSize, setSelectedSize] = useState<string>("M");
  const [price, setPrice] = useState<string>(prices[selectedSize]);
   const handleSizeClick = (size: string) => {
    setSelectedSize(size);
    setPrice(prices[size]);
    
  };
    const sizeLabels = ["XS", "S", "M", "L", "XL"];
     const [isModalOpen, setIsModalOpen] = useState(false);
      const closeModal = () => setIsModalOpen(false);
  return (
    <>
    <div className="relative min-h-screen bg-[#0c0b26] overflow-hidden pt-20 md:pt-0">
      <Header />
        <div className="container mx-auto p-2 lg:p-8 lg:p-10 ">
          <h2 className={`${freehand.className} block text-5xl lg:text-8xl text-center lg:text-left absolute lg:bottom-15 lg:left-15 m-8 mt-[10%] text-[var(--color1)] font-extrabold`}  style={{ textShadow: '0px 4px 20px rgba(252, 155, 155, 1), 0px 0px 2px rgba(252,155,155,0.7)' }}>
  ANTARAGINI'25 TSHIRTS
</h2>
            <div className="flex flex-col gap-2 lg:flex-row justify-center items-center w-full h-fit lg:mb-[5%] lg:h-[200px] p-4 mt-[30%] lg:mt-[15%] ">
              
              <img
  src="/tshirt_front.png"
  alt="Tshirt Front"
  className="hidden lg:block w-[450px] h-fit lg:h-[550px] rounded-lg"
/>
              <TShirtCanvas modelUrl="/tshirt_model.glb"  />
               <img src="/tshirt_back.png" alt="Tshirt Back" className="hidden lg:block w-full h-fit lg:h-[550px] rounded-lg"  />
            </div>
           
           
            <div className="lg:fixed bottom-20 lg:right-30 z-[1000] w-fit h-fit m-8 mb-[20%] lg:mb-8 p-4 bg-white/10 rounded-lg shadow-lg border border-gray-300/50 backdrop-blur-lg flex justify-center items-center">
  <div className=" text-white p-2 md:p-2 rounded-xl ">
    
    <h2 className="text-xl md:text-1xl font-semibold mb-2 ">Antaragni'24 T-shirt Orders</h2>

    <p className="text-3xl font-bold mb-6">{price}</p>
    
    <div className="flex space-x-2 mb-6">
       {sizeLabels.map((size) => (
          <button
            key={size}
            onClick={() => handleSizeClick(size)}
            className={`px-3 py-1.5 rounded-md text-sm border border-gray-600 cursor-pointer font-medium ${
              selectedSize === size ? "bg-white text-gray-900" : " text-white hover:bg-gray-700/50"
            }`}
          >
            {size}
          </button>
        ))}
    </div>
    
    <ul className="text-sm space-y-2 mb-6 text-gray-300">
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Oversized Fit</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>T-shirt Collection: You can collect your T-shirt from C112 Hall-1, IIT Kanpur.</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2"></span>
         <button
        onClick={() => setIsModalOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
      >
        Payment Process
      </button>
      
      </li>
    </ul>

   <a href="https://onlinesbi.sbi.bank.in/sbicollect/icollecthome.htm" target="_blank" rel="noopener noreferrer">
  <button className="w-full py-3 bg-[#FF6D6D] hover:text-white font-bold rounded-lg transition duration-200 cursor-pointer">
    Order Now
  </button>
</a>
    
  </div>
</div>
        </div>
   
        {isModalOpen && (
     
       <div 
  className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] 
             p-4 sm:p-6 min-w-[90%] sm:min-w-[500px] max-w-3xl min-h-[100px] 
             bg-white/10 rounded-xl shadow-2xl border border-gray-300/50 backdrop-blur-lg 
             flex justify-center items-center"
  onClick={closeModal}
>

  <div 
    className="bg-white p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-2xl relative"
    onClick={(e) => e.stopPropagation()} 
  >
 
    <button
      onClick={closeModal}
      className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl font-semibold leading-none p-1 transition"
      aria-label="Close"
    >
      &times;
    </button>

    
    <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800 pr-2 sm:pr-6 text-center">
      Payment Process
    </h2>
    
 
    <p className="text-gray-600 mb-6 text-lg sm:text-2xl leading-relaxed">
      Payment will be done through SBI I-Collect.<br/>
      Click on Order Now to be redirected to SBI I-Collect.<br/>
      Agree to the terms and conditions and proceed.<br/>
      In the "Select Payment Category" dropdown menu, choose Antaragni, IIT Kanpur.<br/>
      Enter your personal details as required.<br/>
      Mention the price of the T-shirt in the Antaragni T-shirt field.<br/>
      Mention the T-shirt size in the Remarks field.<br/>
      Proceed to the next page and verify that all your details are filled in correctly.<br/>
      Complete the payment and take a screenshot of the receipt.<br/>
    </p>

  
  </div>
</div>

      )}
       </div>
       
    </>
  );
}