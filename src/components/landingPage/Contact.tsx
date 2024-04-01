export default function Contact() {
  return (
    <div className="h-full bg-contact bg-cover bg-no-repeat" id="contact">
      <div className="p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto">
        <div className="p-2 sm:p-5 md:p-8 lg:p-11">
          <form className="w-full h-full shadow-xl flex items-start justify-center flex-col text-black bg-white rounded-3xl p-3 sm:p-5 md:p-10">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl sm:mt-5 font-bold">
              <span className="text-nowrap">Contact Us</span>
              <br />
              Now
              <div className="rounded-xl h-2 w-full bg-[#21272A]"></div>
            </div>
            <div className="h-full w-full sm:p-5 center flex-col gap-5">
              <div className="w-full flex flex-col lg:flex-row gap-5 lg:gap-10 items-center justify-between">
                <div className="center flex-col w-full lg:w-1/2 gap-2">
                  <label className="text-lg sm:text-xl md:text-2xl lg:text-3xl w-full text-left">
                    Email
                  </label>
                  <input
                    className=" p-2 md:p-5 rounded-xl w-full border-2 border-[#DBDBDB]"
                    type="email"
                  />
                </div>
                <div className="center flex-col w-full lg:w-1/2 gap-2">
                  <label className="text-lg sm:text-xl md:text-2xl lg:text-3xl w-full text-left">
                    Phone
                  </label>
                  <input
                    className=" p-2 md:p-5 rounded-xl w-full border-2 border-[#DBDBDB]"
                    type="number"
                  />
                </div>
              </div>
              <div className="w-full h-full flex items-start justify-center flex-col gap-2">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl">
                  Comments
                </div>
                <textarea className="w-full rounded-xl h-full min-h-52 p-5 border-2 border-[#DBDBDB]"></textarea>
              </div>
              <div className="w-full center">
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
