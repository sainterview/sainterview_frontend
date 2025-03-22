"use client";
import Header from "@/components/custom/header/Header";
import ScreenModal from "@/components/custom/screenModal";
import InnerTopBar from "@/components/navigation/InnerTopBar";
import SideBar from "@/components/navigation/SideBar";
import { useAuth } from "@/context/AuthContext";
import { DataProvider } from "@/context/CreateInterviewContext";
import LogRocketContoller from "@/utils/LogRocketContoller";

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
      <LogRocketContoller />
      <ScreenModal />
      <SideBar />
      <div className="w-[calc(100vw-300px)] h-screen bg-gray-50 p-10 flex flex-col gap-5">
        <InnerTopBar />
        {!pathname.includes("interview-details") && (
          <Header trackPathName title=" " />
        )}
        <DataProvider>
          <div className="overflow-y-auto h-full">
            {props.children}
            {shouldShowModal && props.modal}
          </div>
        </DataProvider>
      </div>
    </main>
  );
}
