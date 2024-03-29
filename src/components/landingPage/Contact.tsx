import React from "react";

export default function Contact() {
  return (
    <div className="h-screen xl:h-full bg-contact bg-cover bg-no-repeat">
      <div className="p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto">
        <div className="p-2 sm:p-5 md:p-8 lg:p-11">
          <form className="w-full h-full shadow-xl flex items-start justify-center flex-col text-black bg-white rounded-3xl p-10">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-5 font-semibold">
              <span className="text-nowrap">Contact Us</span>
              <br />
              Now
              <div className="rounded-xl h-2 w-full bg-[#21272A]"></div>
            </div>
            <div className="h-full w-full flex items-center mt-5 justify-center flex-col gap-5">
              <div className="w-full flex flex-col lg:flex-row gap-5 lg:gap-1 items-center justify-between">
                <div className="flex items-center justify-center gap-8 w-full lg:w-fit">
                  <label className="text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    Email
                  </label>
                  <input
                    className=" p-2 md:p-5 rounded-xl shadow-lg  w-full lg:w-fit"
                    type="email"
                  />
                </div>
                <div className="flex items-center justify-center gap-8 w-full lg:w-fit">
                  <label className="text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    Phone
                  </label>
                  <input
                    className=" p-2 md:p-5 rounded-xl shadow-lg w-full lg:w-fit"
                    type="number"
                  />
                </div>
              </div>
              <div className="w-full h-full flex items-start justify-center flex-col gap-5">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl">
                  Comments
                </div>
                <textarea className="w-full rounded-xl shadow-lg h-full p-2"></textarea>
              </div>
              <div className="w-full flex items-center justify-end">
                <button
                  className="rounded-xl text-base sm:text-lg md:text-xl lg:text-2xl text-white bg-[#21272A] font-semibold px-5 py-3"
                  type="submit"
                >
                  Send a Request
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
