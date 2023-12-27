"use client";
import { Navbar } from "@/types/enums";
import { usePathname } from "next/navigation";
interface HeaderInterface {
  title?: string;
  trackPathName?: boolean;
}
export default function Header({ title, trackPathName }: HeaderInterface) {
  const pathName = usePathname().split("/").pop();
  function getTitleFromPathName(): string {
    switch (pathName) {
      case "dashboard":
        return Navbar.Reports;
      case "interview":
        return Navbar.Interviews;
      case "notifications":
        return Navbar.Notifications;
      case "settings":
        return Navbar.Settings;
      case "subscription":
        return "Subscription";
      case "profile":
        return "Profile";
      case "reports":
        return "Reports";
      default:
        return title ? title : "Title";
    }
  }
  return (
    <h1 className="text-3xl font-semibold">
      {trackPathName ? getTitleFromPathName() : title}
    </h1>
  );
}
