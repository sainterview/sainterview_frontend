"use client";
import axios from "axios";
import NotificationCard from "./NotificationCard";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import { Key } from "react";
import Spinner from "@/components/custom/spinner";
import { IconBellRinging } from "@tabler/icons-react";

export default function Notifications() {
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
    return <Spinner h="full" w="full" />;
  }

  if (error) {
    return <div>error Fetching Data</div>;
  }

  return (
    <>
      {data.data.notifications.length > 0 ? (
        <div className="flex flex-col gap-5 p-5">
          {data.data.notifications.map(
            (items: any, index: Key | null | undefined) => (
              <NotificationCard {...items} key={index} />
            ),
          )}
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
