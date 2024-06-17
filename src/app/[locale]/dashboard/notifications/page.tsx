"use client";
import axios from "axios";
import NotificationCard from "./NotificationCard";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import { Key } from "react";
import Spinner from "@/components/custom/spinner";
import { IconBellRinging } from "@tabler/icons-react";

export default function Notifications() {
  const dummyData = [
    {
      name: "M Akil P Raj",
      time: "10:30 AM",
      message: "lorem ipsum dolor sit amet, consectetur adip",
    },
    {
      name: "Ananya Siraj",
      time: "11:00 AM",
    },
  ];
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
  console.log("notification", data);
  if (isLoading) {
    return <Spinner h="full" w="full" />;
  }

  if (error) {
    return <div>error Fetching Data</div>;
  }

  return (
    <>
      {dummyData.length > 0 ? (
        <div className="flex flex-col gap-5 p-5">
          {dummyData?.map((items: any, index: number) => (
            <NotificationCard {...items} key={index} />
          ))}
        </div>
      ) : (
        <div className="w-full h-full center">
          <div className="center gap-1 text-gray-500">
            <IconBellRinging size={70} stroke={1.5} color="currentColor" />
            <p className="text-5xl text-gray-500 font-semibold">
              No Notifications <br />
            </p>
          </div>
        </div>
      )}
    </>
  );
}
