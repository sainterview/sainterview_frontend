import Image from "next/image";
import React from "react";

import logo_black from "@/assets/logos/logo-black.png";

import {
  IconVideo,
  IconCategory2,
  IconBell,
  IconSettings,
  IconInfoCircle,
  IconLogout,
} from "@tabler/icons-react";
import Link from "next/link";
import { Navbar, NavbarRoutes } from "@/types/enums";
import { useAuth } from "@/context/AuthContext";

type Props = {};

const SideBar = (props: Props) => {
  const navlinks = [
    {
      name: Navbar.Reports,
      icon: IconCategory2,
      link: NavbarRoutes.Reports,
    },
    {
      name: Navbar.Interviews,
      icon: IconVideo,
      link: NavbarRoutes.Interviews,
    },
    {
      name: Navbar.Notifications,
      icon: IconBell,
      link: NavbarRoutes.Notifications,
    },

    {
      name: Navbar.Settings,
      icon: IconSettings,
      link: NavbarRoutes.Settings,
    },
  ];

  const { logout } = useAuth();
  return (
    <div className=" min-w-[300px] bg-white min-h-screen shadow-lg text-black   p-4">
      <div className="grid grid-rows-6 h-full">
        <Link className="flex items-center justify-center" href={"reports"}>
          <Image src={logo_black} alt="Sainterview" width={200} height={50} />
        </Link>
        <div className="flex flex-col justify-center items-start row-span-3 px-5">
          {navlinks.map((link, index) => (
            <Link
              href={link.link}
              key={index}
              className="flex items-center justify-start space-x-2 my-2 p-2 w-full rounded-md cursor-pointer hover:bg-gray-100"
            >
              <div className=" flex items-center justify-center">
                <link.icon size={38} />
              </div>
              <div className="text-lg font-medium">{link.name}</div>
            </Link>
          ))}
        </div>

        <div className="mx-auto">
          <Link
            href="/dashboard/subscription"
            className="bg-black text-white font-semibold px-8 py-3 rounded-lg"
          >
            Your Subscription
          </Link>
          <div className="w-full relative rounded-full bg-gray-200 h-3 mt-6 mb-1">
            <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-slate-800 rounded-full"></div>
          </div>
          <div className="text-end text-sm text-gray-500">2/5 Used</div>
        </div>

        <div className="flex flex-col  justify-end px-3 space-y-3">
          <div className="px-6 space-y-7">
            <Link href="/help" className="text-gray-700   text-sm flex ">
              <IconInfoCircle size={20} className="mr-3" /> Help & information
            </Link>
            <button
              onClick={() => {
                logout();
              }}
              className="text-gray-700  text-sm flex "
            >
              <IconLogout size={20} className="mr-3" /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
