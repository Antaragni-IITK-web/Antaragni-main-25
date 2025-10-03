"use client";

import { FaInstagram, FaYoutube, FaLinkedin, FaFacebook, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#101621] left-0 w-full text-white">
      {/* Top Border */}
      <div className="border-t border-white/60"></div>

      {/* Social Icons */}
      <div className="flex justify-center space-x-6 py-3 text-xl">
        <a href="https://www.instagram.com/antaragni.iitkanpur/"><FaInstagram /></a>
        <a href="https://www.youtube.com/user/antaragniiitkanpur"><FaYoutube /></a>
        <a href="https://www.linkedin.com/company/antaragni-iit-kanpur/mycompany/"><FaLinkedin /></a>
        <a href="https://twitter.com/antaragni"><FaXTwitter /></a>
        <a href="https://www.facebook.com/antaragni.iitk/"><FaFacebook /></a>
        <a href="https://whatsapp.com/channel/0029Vak8LmD9mrGWHTsPIR3r"><FaWhatsapp /></a>
      </div>

      {/* Footer Text */}
      <p className="text-center text-sm pb-3">
        © 2025 Antaragni, IIT Kanpur. All Rights Reserved.
      </p>
    </footer>
  );
}
