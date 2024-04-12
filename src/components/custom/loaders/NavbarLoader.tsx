import React from "react";

const NavbarLoader = () => {
  return (
    <section className="bg-gray-100 ">
      <div className="container flex flex-col items-center justify-between p-6 mx-auto space-y-4 animate-pulse sm:space-y-0 sm:flex-row">
        <p className="w-32 h-2 bg-gray-200 rounded-lg "></p>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
          <p className="w-20 h-2 bg-gray-200 rounded-lg "></p>
        </div>
      </div>
    </section>
  );
};

export default NavbarLoader;
