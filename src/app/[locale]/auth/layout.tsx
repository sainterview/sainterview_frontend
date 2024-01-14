"use client";
import { AuthProvider } from "@/context/AuthContext";
import { DataProvider } from "@/context/CreateInterviewContext";

import { usePathname } from "next/navigation";

export default function RootLayout(props: any) {
  const pathname = usePathname();
  const shouldShowModal = pathname.includes("/new-company-info/");
  return (
    <main className="flex">
      <div className="overflow-y-auto h-full">
        <AuthProvider>
          {props.children}
          {props.modals}
        </AuthProvider>
      </div>
    </main>
  );
}
