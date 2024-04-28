"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IconHandFinger, IconAlertTriangle } from "@tabler/icons-react";
import logo from "@/assets/logos/logo-black.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import useSWR from "swr";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import Modal from "@/components/custom/modal";
import BottomBar from "@/components/create-interview/BottomBar";
import router from "next/navigation";

type Props = {};

const Page = (props: Props) => {
  const pathname = usePathname();
  // const [loader, setloader] = useState(false);
  const segments = pathname.split("/");
  const id = segments.length >= 3 ? segments[3] : null;

  const fetcher = (url: string) => {
    const token = localStorage.getItem("attendeeToken");
    const headers = token
      ? { Authorization: `Bearer ${token}` }
      : {
          Authorization: `Bearer `,
        };

    return axios.get(url, { headers }).then((res) => res.data);
  };

  const {
    data: interviewData,
    error: interviewError,
    isLoading: interviewIsLoading,
  } = useSWR(`${API_BASE_URL}/interview/${id}`, fetcher);

  const {
    data: avatarData,
    error: avatarError,
    isLoading: avatarIsLoading,
  } = useSWR(
    interviewData?.data?.avatar_id
      ? `${API_BASE_URL}/avatar/${interviewData.data.avatar_id}`
      : null,
    fetcher,
  );

  // const onSave = () => {
  //   console.log("onSave");
  //   router.push(`/take-interview/${id}/welcome`);
  // };

  console.log(avatarData);
  // Handle loading and error states
  if (interviewIsLoading) return <FullScreenLoader />;
  if (interviewError) return <div>Error fetching CV Details</div>;

  if (avatarIsLoading) return <FullScreenLoader />;
  if (avatarError) return <div>Error fetching avatar data</div>;

  return (
    <div className="bg-[#F2F4F8] h-screen p-11">
      <Modal
        type="interview"
        bottomBar={
          <>
            <div className="flex justify-end items-center">
              <Link
                href={`/take-interview/${id}/welcome`}
                className="px-4 py-2 rounded-full text-white text-xl font-semibold bg-black"
              >
                Save & Continue
              </Link>
            </div>
          </>
          // <BottomBar onNext={onNext} onBack={onBack} loading={loader} />
        }
      >
        <div className="w-full h-full p-6">
          <div className="text-3xl font-bold text-black mt-3">CV Details</div>
          <textarea
            className="w-full rounded-lg border border-gray-300 p-2"
            cols={5}
            rows={7}
          ></textarea>
        </div>
      </Modal>
    </div>
  );
};

export default Page;
