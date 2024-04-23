"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

export default function Navbar() {
  const [click, setClick] = useState(false);
  const [scroll, setScroll] = useState<number | 0>();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScroll(latest);
  });

  const navContainer = {
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "linear",
        stiffness: 300,
        duration: 0.5,
      },
    },
    hidden: {
      x: -250,
      opacity: 0,
      transition: {
        type: "linear",
        stiffness: 300,
        duration: 0.5,
      },
    },
  };

  return (
    <nav
      className={`w-full fixed z-50 backdrop-filter backdrop-blur-lg bg-opacity-30 ${
        scroll && scroll > 650 ? "bg-black" : "bg-transparent"
      }`}
    >
      <div className="h-16 hidden lg:flex items-center justify-between text-xl p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto ">
        <div className="gap-12 items-center justify-start hidden lg:flex text-white">
          <Link href={"/"}>
            <Image
              src="/images/logo_min.png"
              alt="logo"
              width={70}
              height={70}
              className="object-contain block"
            />
          </Link>
          <Link href={"#solutions"} className="hover:underline cursor-pointer">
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
        <Link
          href={"/auth/login"}
          className="bg-white rounded-xl hidden lg:block text-black font-semibold px-5 py-2"
        >
          Login
        </Link>
      </div>
      <div className="lg:hidden p-5 sm:p-8 md:p-10 lg:p-16 w-full flex items-center justify-between relative">
        <AnimatePresence>
          {click && (
            <motion.div
              initial="hidden"
              animate={click ? "visible" : "hidden"}
              exit="hidden"
              variants={navContainer}
              className="z-50 min-h-screen w-full absolute inset-0 flex items-center justify-start flex-col bg-white"
            >
              <div className="w-full flex items-center justify-end p-5 sm:p-8 md:p-10 lg:p-16 ">
                <Image
                  src="/images/icons/close.svg"
                  alt="logo"
                  width={45}
                  height={45}
                  className="object-contain"
                  onClick={() => setClick(!click)}
                />
              </div>
              <div className="center flex-col text-black text-3xl h-full center gap-10 mb-10">
                <Link
                  href={"#solutions"}
                  className="hover:underline cursor-pointer"
                >
                  Solutions
                </Link>
                <Link
                  href={"#feature"}
                  className="hover:underline cursor-pointer"
                >
                  Features
                </Link>
                <Link
                  href={"#contact"}
                  className="hover:underline cursor-pointer"
                >
                  Contact Us
                </Link>
                <Link
                  href={"#benefits"}
                  className="hover:underline cursor-pointer"
                >
                  Benefits
                </Link>
                <Link href={"/auth/signup"}>
                  <button className="bg-white rounded-xl invert text-4xl text-black font-semibold px-5 py-2 min-w-fit">
                    Login
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!click && (
          <Image
            src="/images/icons/menu.svg"
            alt="logo"
            width={45}
            height={45}
            className="object-contain"
            onClick={() => setClick(true)}
          />
        )}
        <div>
          <Link href={"#"}>
            <Image
              src="/images/logo.png"
              alt="logo"
              width={100}
              height={200}
              className="object-contain"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}
