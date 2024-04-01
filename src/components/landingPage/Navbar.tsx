"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [click, setClick] = useState(false);
  return (
    <div className="w-full">
      <div className="h-20 hidden lg:flex items-center justify-between text-xl p-5 sm:p-8 md:p-10 lg:p-16 max-w-screen-2xl mx-auto ">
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
        <div>
          {click ? (
            <div className="z-50 min-h-screen w-full absolute inset-0 flex items-center justify-start flex-col bg-white">
              <div className="w-full flex items-center justify-end p-5 sm:p-8 md:p-10 lg:p-16 ">
                <Image
                  src="/images/icons/close.svg"
                  alt="logo"
                  width={45}
                  height={45}
                  className="object-contain"
                  onClick={() => setClick(false)}
                />
              </div>
              <div className="center flex-col text-black text-3xl gap-5 mb-10">
                <Link href={"#"} className="hover:underline cursor-pointer">
                  Solutions
                </Link>
                <Link href={"#"} className="hover:underline cursor-pointer">
                  Features
                </Link>
                <Link href={"#"} className="hover:underline cursor-pointer">
                  Contact Us
                </Link>
                <Link href={"/auth/signup"}>
                  <button className="bg-white rounded-xl invert text-base sm:text-lg md:text-xl text-black font-semibold px-5 py-2">
                    Login
                  </button>
                </Link>
              </div>
            </div>
          ) : (
            <Image
              src="/images/icons/menu.svg"
              alt="logo"
              width={45}
              height={45}
              className="object-contain"
              onClick={() => setClick(true)}
            />
          )}
        </div>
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
    </div>
  );
}
