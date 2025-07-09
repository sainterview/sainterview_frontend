"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  IconHandFinger,
  IconAlertTriangle,
  IconClockExclamation,
} from "@tabler/icons-react";
import logo from "@/assets/logos/logo-black.png";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import useSWR from "swr";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import altimg from "@/assets/logos/logo-black.png";

type Props = {};

const Page = (props: Props) => {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const router = useRouter();
  const id = segments.length >= 3 ? segments[3] : null;
  const [mediaAccessError, setMediaAccessError] = useState(false);
  const [countDown, setCountDown] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Fix hydration error by ensuring client-side rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  const fetcher = (url: string) => {
    // Check if we're on the client side before accessing localStorage
    if (typeof window === "undefined") {
      return Promise.reject(new Error("Not on client side"));
    }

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
  } = useSWR(mounted ? `${API_BASE_URL}/interview/${id}` : null, fetcher);

  // Client-side authentication check
  useEffect(() => {
    if (mounted && typeof window !== "undefined") {
      const token = localStorage.getItem("attendeeToken");
      if (!token) {
        router.push(`/take-interview/${id}/verify`);
      }
    }
  }, [mounted, id, router]);

  const getMediaPermissions = () => {
    console.log("Getting media permissions");
    navigator.mediaDevices
      .getUserMedia({ audio: true, video: true })
      .then(() => {
        console.log("Media access granted");
        setMediaAccessError(false);
      })
      .catch(() => {
        console.log("Media access denied");
        setMediaAccessError(true);
      });
  };

  useEffect(() => {
    getMediaPermissions();
  }, []);

  if (!mounted) {
    return <FullScreenLoader />;
  }

  if (interviewIsLoading) return <FullScreenLoader />;
  if (interviewError) {
    console.error("Error fetching interview data:", interviewError);
    return <div>Error fetching interview details. Please try again.</div>;
  }

  console.log(interviewData);

  return (
    <div className="bg-[#F2F4F8] 2xl:h-screen h-full p-11">
      {countDown && (
        <CountDownModal start={5} id={id} setCountDown={setCountDown} />
      )}
      {mediaAccessError ? (
        <MediaPermissionsModal
          message="Please enable camera and microphone access to proceed with the interview."
          onTryAgain={getMediaPermissions}
        />
      ) : (
        ""
      )}

      <div className="flex justify-center items-center">
        <CompanyLogo
          companyProfile={interviewData?.data?.company_profile}
          companyName={interviewData?.data?.company_name}
        />
      </div>
      <div className="flex  flex-col justify-center items-center mt-11">
        <p className="text-3xl font-bold text-[#232323]">
          <span className="capitalize">
            {interviewData?.data?.company_name
              ? interviewData?.data?.company_name
              : " Company"}
          </span>{" "}
          has selected you for an interview
        </p>
        <p className="mt-8 text-xl text-gray-600">
          You have been invited to taken an interview for the
          <span> {interviewData?.data?.designation}</span> at the
          <span className="capitalize">
            &nbsp;
            {interviewData?.data?.company_name
              ? interviewData?.data?.company_name
              : " Company"}
          </span>{" "}
        </p>
      </div>
      <div className="grid grid-cols-2 max-w-screen-xl mx-auto px-11 mt-10">
        <div>
          <h3 className="text-3xl font-bold text-black">Requirements</h3>
          <ul className="pl-11 mt-3 space-y-4">
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A working
              Web Camera
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A working
              microphone
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />
              Fast & Stable internet connectivity
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A place
              with minimal background noise
            </li>
          </ul>
        </div>
        <div className="relative h-[350px] overflow-clip">
          <Image
            src={interviewData?.data?.thumbnail || "/images/default-avatar.png"}
            layout="fill"
            alt="Avatar Thumbnail"
            className="rounded-2xl object-cover object-center bg-gray-700"
            onError={(e) => {
              console.error("Image failed to load:", e);
              // Set a fallback image
              e.currentTarget.src = "/images/default-avatar.png";
            }}
          />
        </div>
      </div>
      <div className="my-6 grid-cols-2 grid">
        <div className="flex items-center justify-center space-x-2">
          <IconAlertTriangle size={50} className="text-gray-500" />
          <p>
            This interview process will be simitar to a live interview.
            <br /> Once the interview begins it will not pause until <br />
            interview is fully completed
          </p>
        </div>

        {!mediaAccessError && (
          <button
            onClick={() => {
              setCountDown(true);
            }}
            className="w-2/5 text-center py-2 rounded-xl text-white bg-[#21272A] flex justify-center items-center text-2xl font-semibold"
          >
            Start Interview
          </button>
        )}
      </div>
      <div className=" flex justify-center items-center space-y-4 flex-col">
        <div>
          <p className="text-gray-500 font-semibold text-center">Powered By</p>
          <div className="w-[150px] relative overflow-clip mx-auto">
            <Image src={logo} alt="company logo" width={150} height={150} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

// Robust CompanyLogo component with fallback handling to prevent 403 spam
const CompanyLogo = ({
  companyProfile,
  companyName,
}: {
  companyProfile?: string;
  companyName?: string;
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | undefined>(companyProfile);
  const [hasTriedFallback, setHasTriedFallback] = useState(false);

  useEffect(() => {
    // Reset state when companyProfile changes
    setImageSrc(companyProfile);
    setImageError(false);
    setHasTriedFallback(false);
  }, [companyProfile]);

  const handleImageError = () => {
    console.error("Company logo failed to load:", imageSrc);
    setImageError(true);

    if (!hasTriedFallback) {
      console.log("Trying fallback logo");
      setImageSrc("/images/logo.png");
      setHasTriedFallback(true);
    } else {
      console.log("Fallback also failed, showing placeholder");
      setImageSrc(undefined);
    }
  };

  // Don't render anything if there's no valid image source and we've tried fallback
  if (!imageSrc || (imageError && hasTriedFallback)) {
    return (
      <div className="w-[200px] h-[200px] bg-gray-200 flex items-center justify-center rounded border">
        <span className="text-gray-500 text-center px-4">
          {companyName || "Company"} Logo
        </span>
      </div>
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={`${companyName || "Company"} logo`}
      width={200}
      height={200}
      className="bg-white rounded border"
      onError={handleImageError}
      priority
      onLoad={() => {
        console.log("Company logo loaded successfully:", imageSrc);
      }}
    />
  );
};

const MediaPermissionsModal = ({
  message,
  onTryAgain,
}: {
  message: string;
  onTryAgain: () => void;
}) => {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[99999999]">
      <div className="bg-white p-6 rounded">
        <p>{message}</p>
        <button
          onClick={onTryAgain}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

const CountDownModal = ({
  start,
  id,
  setCountDown,
}: {
  start: number;
  id: string | null;
  setCountDown: (value: boolean) => void;
}) => {
  const [counter, setCounter] = useState(start);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev > 0) {
          return prev - 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    if (counter === 0) {
      router.push(`/take-interview/${id}`);
    }
    return () => clearInterval(timer);
  }, [start, id, counter, router]);

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[99999999]">
      <div className="bg-white p-6 rounded-lg h-1/3 w-1/3 flex items-center justify-evenly flex-col text-2xl gap-5">
        <IconClockExclamation size={70} stroke={1.5} color="currentColor" />
        <p>
          Your interview will start in{" "}
          <span className="text-red-600 font-bold text-3xl">{counter}</span>
        </p>
        <button
          className="w-1/3 text-center py-2 rounded-xl text-white bg-black text-2xl"
          onClick={() => setCountDown(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
