"use client";
import React, { useState } from "react";
import Image from "next/image";
import Title from "./title";
import { AnimatePresence, motion } from "framer-motion";
import { solutiondata } from "@/utils/landingdata";

export default function Solutions() {
  const [imgdesc, setImgdesc] = useState(0);

  return (
    <div
      className="h-full lg:h-screen xl:h-full w-full p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto"
      id="solutions"
    >
      <Title title="Solutions" sub="Future Ready Conversations" />
      <div className="flex flex-col h-full items-center justify-between text-black">
        <div className="center gap-3 sm:gap-5 flex-wrap sm:flex-nowrap text-2xl">
          {solutiondata.map((option, index) => (
            <button
              key={index}
              className={`font-semibold text-nowrap text-sm sm:text-lg md:text-xl lg:text-2xl rounded-xl p-2 sm:py-3 sm:px-5 ${
                imgdesc === index
                  ? "bg-[#21272A] text-white"
                  : "border-[1px] border-[#A9A9A9]"
              }`}
              onClick={() => setImgdesc(index)}
            >
              {option.title}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            className="p-5 center flex-col-reverse lg:flex-row px-10"
            initial={{ x: 1, opacity: 0 }}
            animate={{ x: -1, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ delay: 0.05, duration: 0.2 }}
            key={imgdesc}
          >
            <div className="w-full lg:w-2/5 center">
              <p className="text-[#737373] text-lg md:text-xl lg:text-2xl text-center lg:text-left font-semibold">
                {solutiondata[imgdesc].desc}
              </p>
            </div>
            <div className="w-full lg:w-3/5 center">
              <Image
                src={solutiondata[imgdesc].img}
                alt={`feature_${imgdesc + 1}`}
                width={700}
                height={700}
                className="object-scale-down block"
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>
        <ul className="center gap-5 pt-5 center">
          {solutiondata.map((option, index) => (
            <li
              key={index}
              className={`rounded-full h-3 w-3 ${
                imgdesc === index ? "bg-[#000000]" : "bg-[#D9D9D9]"
              }`}
            ></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
