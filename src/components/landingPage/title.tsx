import React from "react";

type Title = {
  title: string;
  sub: string;
};

export default function Title({ title, sub }: Title) {
  return (
    <div className="w-full flex items-center justify-center mb-10">
      <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl w-fit text-black font-bold uppercase mr-5">
        <span className="text-nowrap">Our</span>
        <br />
        {title}
        <div className="rounded-xl h-2 bg-[#21272A]"></div>
      </div>
      <div className="w-full h-[1px] bg-[#BABABA] rounded-lg"></div>
      <div className="rounded-2xl px-3 py-1 font-medium text-xs sm:text-sm md:text-base lg:text-lg text-nowrap whitespace-nowrap bg-[#000000] text-white">
        {sub}
      </div>
    </div>
  );
}
