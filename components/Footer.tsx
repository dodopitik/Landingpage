"use client";
import { motion } from "framer-motion";
const Footer = () => {
  return (
    <div className="bg-black py-1 ">
        <div className="flex justify-between px-5">

       <motion.div
        className="flex gap-50 text-white whitespace-nowrap"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      >
        <p>Braditams™ 2025</p>
        <p>Diskominfosand Yogyakarta</p>
        <p>Network Engineer</p>
        <p>Klaten - Indonesia</p>
        <p>Website Engineer</p>
        <p>NextJs - Enthusiast</p>
       
      
      </motion.div>
        </div>
    </div>
  )
}

export default Footer