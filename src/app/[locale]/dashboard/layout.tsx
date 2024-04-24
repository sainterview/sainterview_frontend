"use client";
import Header from "@/components/custom/header/Header";
import InnerTopBar from "@/components/navigation/InnerTopBar";
import SideBar from "@/components/navigation/SideBar";
import { useAuth } from "@/context/AuthContext";
import { DataProvider } from "@/context/CreateInterviewContext";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function RootLayout(props: any) {
  const pathname = usePathname();
  const shouldShowModal = pathname.includes("/popups/");
  const { verifyToken } = useAuth();

  useEffect(() => {
    verifyToken();
  }, [pathname]);
  return (
    <main className="flex">
      <div className="z-[999999] fixed inset-0 md:hidden backdrop-blur-xl flex items-center justify-center ">
        <div className="w-2/3 h-2/3 bg-white rounded-xl  p-6 overflow-y-scroll scroll-smooth">
          <h1 className="text-start mb-3 text-3xl font-bold text-black">
            Exclusive Access on Larger Screens
          </h1>
          <p className="text-gray-700">
            Oops! It looks like you&#39;re accessing our application on a
            smaller screen. To unlock all the amazing features and
            functionalities, we recommend switching to a device with a larger
            screen.
          </p>

          <p className="text-gray-700 mt-2">
            Unfortunately, some features are exclusively available on larger
            screens. Here&#39;s what you&#39;re missing out on:
          </p>

          <ul className="mt-3">
            <li>
              <h2 className="font-bold underline mt-1  w-fit text-sm">
                Expanded View:
              </h2>
              <p className="text-sm">
                Enjoy a spacious layout and enhanced visualization of content.
              </p>
            </li>
            <li>
              <h2 className="font-bold underline mt-1  w-fit text-sm">
                Optimized Experience:
              </h2>
              <p className="text-sm">
                Get the best experience possible with our application&#39;s full
                capabilities.
              </p>
            </li>
            <li>
              <h2 className="font-bold underline mt-1  w-fit text-sm">
                Full Functionality:
              </h2>
              <p className="text-sm">
                {" "}
                Access all controls and settings conveniently with ample screen
                space.
              </p>
            </li>
          </ul>
          <p className="text-gray-700 mt-2">
            We apologize for any inconvenience, but we&#39;re committed to
            providing the best experience for our users. Make the switch to a
            larger screen to enjoy our app to its fullest potential.
          </p>
          <p className="text-gray-700 mt-2">
            Thank you for understanding, and we hope to see you soon on a larger
            device!
          </p>
        </div>
      </div>
      <SideBar />
      <div className="w-[calc(100vw-300px)] h-screen bg-gray-50 p-10 flex flex-col gap-5">
        <InnerTopBar />
        {!pathname.includes("interview-details") && (
          <Header trackPathName title=" " />
        )}
        <div className="overflow-y-auto h-full">
          {props.children}
          {shouldShowModal && <DataProvider>{props.modal}</DataProvider>}
        </div>
      </div>
    </main>
  );
}
