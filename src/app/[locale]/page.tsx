import Link from "next/link";
import Contact from "@/components/landingPage/Contact";
import { benifitsdata, featuredata } from "@/utils/landingdata";
import Navbar from "@/components/landingPage/Navbar";
import Solutions from "@/components/landingPage/Solutions";
import Image from "next/image";
import Title from "@/components/landingPage/title";

export default function Home() {
  return (
    <main className="p-0 m-0 bg-white">
      <div className="bg-hero bg-cover bg-no-repeat">
        {/* Navbar Section */}
        <Navbar />
        {/* End of Navbar Section */}

        {/* Hero Section */}
        <section className="h-screen w-full pt-20">
          <div className="h-full flex items-center justify-evenly flex-col px-5 sm:px-8 md:px-10 lg:px-16 max-w-screen-2xl mx-auto">
            <div>
              <Image
                src="/images/logo.png"
                alt="hero-image"
                width={400}
                height={400}
                className=" object-contain block"
                priority
              />
            </div>
            <div className="w-full center gap-10 xl:gap-10 capitalize flex-col">
              <p className="text-2xl lg:text-4xl 2xl:text-6xl font-normal text-center center flex-col gap-5 text-white">
                <span className="font-semibold">
                  Revolutionizing Interviews with
                </span>
                <span className="normal-case font-light xl:text-5xl">
                  A seamless fusion of Precision, Efficiency and Future-Ready
                  Innovation
                </span>
              </p>
              <div className="flex tiems-center justify-center gap-8 font-medium">
                <Link
                  href={"/auth/signup"}
                  className="font-semibold border-[1px] border-white text-white text-sm sm:text-lg md:text-xl lg:text-2xl rounded-xl py-2 px-5 text-center"
                >
                  Get Started
                </Link>

                <Link
                  href={"/auth/login"}
                  className="font-semibold border-[1px] border-white text-sm sm:text-lg md:text-xl lg:text-2xl rounded-xl py-2 px-5 bg-white text-black text-center"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* End of Hero Section */}
      </div>

      {/* Solutions Section */}
      <Solutions />
      {/* End of Solutions Section*/}

      {/* Features Section */}
      <section
        className="w-full h-full p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto"
        id="feature"
      >
        <Title title="Features" sub="Elevating Interview Experience" />
        <div className="center flex-col">
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-center text-[#C0C0C0]">
            Uncover the distinctive features that set our automated interview
            system apart, elevating your recruitment experience to unprecedented
            heights.
          </p>
          <ul className="w-full center flex-wrap gap-5 md:gap-8 lg:gap-10 py-5">
            {featuredata.map((item, index) => (
              <li
                className="max-w-xl flex items-start justify-start gap-1 flex-col p-5"
                key={index}
              >
                <div className="p-3 rounded-lg shadow-lg">
                  <Image
                    src={item.img}
                    alt="feature img"
                    width={45}
                    height={45}
                  />
                </div>
                <span className="text-lg md:text-xl lg:text-2xl font-semibold text-black text-left">
                  {item.title}
                </span>
                <p className="text-base md:text-lg lg:text-xl text-[#999999]">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* End of Features Section*/}

      {/* Pricing Section */}
      <section
        className="h-80 w-full center p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto"
        id="pricing"
      >
        <div className="bg-price bg-cover bg-no-repeat center flex-col gap-5 lg:gap-0 lg:flex-row lg:justify-between rounded-3xl lg:h-full w-full p-5 md:p-10 lg:p-20">
          <div className="w-full center flex-col item">
            <span className="w-full text-center lg:text-left text-lg md:text-xl lg:text-3xl font-semibold text-white">
              Discover the concrete benefits awaiting you
            </span>
            <span className="w-full text-center lg:text-left text-base sm:text-lg md:text-xl lg:text-2xl text-[#C3C3C3] font-semibold">
              revolutionizing your recruitment processes.
            </span>
          </div>
          <button className="bg-white rounded-xl text-lg md:text-xl lg:text-3xl capitalize text-nowrap text-black font-semibold px-5 py-3">
            Find the quote
          </button>
        </div>
      </section>
      {/* End of Pricing Section*/}

      {/* Benifits Section */}
      <section
        className="w-full h-full p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto"
        id="benefits"
      >
        <Title title="benefits" sub="Transformative Impact" />
        <ul className="w-full center flex-wrap gap-10 py-5">
          {benifitsdata.map((item, index) => (
            <li className="max-w-xl center p-2 sm:p-5 max-h-xl" key={index}>
              <div className="bg-[#000000] h-44 rounded-l-2xl center w-[25%]">
                <Image src={item.img} alt="img" width={60} height={60} />
              </div>
              <div className="center flex-col gap-1 p-2 sm:p-5 w-[75%] h-full">
                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-black font-semibold text-left sm:text-center w-full">
                  {item.title}
                </span>
                <span className="text-sm md:text-lg lg:text-xl text-[#878787] text-left sm:text-center">
                  {item.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
      {/* End of Benifits Section */}

      {/* Contact Section */}
      <Contact />
      {/* End of Contact Section*/}

      {/* Footer Section */}
      <section className="bg-footer w-full -mb-14 ">
        <div className="center flex-col gap-10 p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto text-white">
          <div>
            <Image
              src="/images/logo.png"
              alt=""
              width={250}
              height={250}
              className="object-contain block"
            />
          </div>
          <div className="center gap-10 text-lg sm:text-xl md:text-2xl lg:text-3xl">
            <Link
              href={"#solutions"}
              className="hover:underline cursor-pointer"
            >
              Solutions
            </Link>
            <Link href={"#feature"} className="hover:underline cursor-pointer">
              Features
            </Link>
            <Link href={"#contact"} className="hover:underline cursor-pointer">
              Contact Us
            </Link>
            <Link href={"#benefits"} className="hover:underline cursor-pointer">
              Benefits
            </Link>
          </div>
          <div className="flex items-center flex-col sm:flex-row justify-between text-base sm:text-lg md:text-xl lg:text-2xl  w-full">
            <span>clientcare@sainterview.com</span>
            <span>Phone:  +91 22 3596 1282 </span>
          </div>
          <div className="text-base sm:text-lg md:text-xl lg:text-2xl capitalize">
            2024 All Rights Reserved
          </div>
        </div>
      </section>
      {/* End of Footer Section*/}
    </main>
  );
}
