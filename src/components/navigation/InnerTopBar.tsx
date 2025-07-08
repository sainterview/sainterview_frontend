"use client";
import axios from "axios";

import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";

import Image from "next/image";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import NavbarLoader from "../custom/loaders/NavbarLoader";
import LogRocket from "logrocket";

type Props = {};

const InnerTopBar = (props: Props) => {
  const fetcher = async (url: string) => {
    const token = localStorage.getItem("jwtToken");
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {
          Authorization: `Bearer `,
        };

    const res = await axios.get(url, { headers });
    return res.data;
  };
  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/organization`,
    fetcher,
  );
  console.log(data);

  if (isLoading) {
    return <NavbarLoader />;
  }

  // if (error) {
  //   return <div>error Fetching Data</div>;
  // }
  if (data.data.email) {
    LogRocket.identify(data?.data?.email ?? "email", {
      name: data?.data?.name ?? "username",
      email: data?.data?.email ?? "email",
      subscriptionType: "pro",
    });
  }

  return (
    <div className="flex justify-between items-center">
      <div className="flex-1">
        <div className="flex space-x-3">
          <div className="relative w-2/4">
            <input
              type="text"
              className="w-full h-12 bg-[#E7E7E7] rounded-full p-4"
              placeholder="Search"
            />
            {/* <div className="absolute top-3 left-3 ">tes</div> */}
          </div>
          <div>
            <Link
              href={"/dashboard/popups/choose-interview-type"}
              className="px-3 py-2 bg-black font-semibold text-white rounded-full h-12 text-xl flex space-x-3 justify-center items-center"
              onClick={() => {
                sessionStorage.clear();
              }}
            >
              <IconPlus />
              Create
            </Link>
          </div>
        </div>
      </div>
      {/* {data.data ? ( */}
      <Link
        href={"/dashboard/settings"}
        className="bg-[#E7E7E7] rounded-full p-4 py-2 flex items-center justify-center space-x-2"
      >
        <div className="w-12 h-12 overflow-hidden flex items-center rounded-full relative">
          <Image
            src={
              data?.data?.profile_pic ??
              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
            }
            alt="profile Pic"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-fit"
            onError={(e) => {
              console.error("Profile picture failed to load, using fallback");
              // Set to local fallback if external fails
              e.currentTarget.src = "/images/logo.png";
            }}
            onLoad={() => {
              console.log("Profile picture loaded successfully");
            }}
          />
        </div>
        <div>
          <p className="text-gray-800 text-sm font-semibold">
            {data?.data?.name ?? "username"}
          </p>
          <p className="text-gray-600 text-xs font-light">
            {data?.data?.email ?? "email"}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default InnerTopBar;
