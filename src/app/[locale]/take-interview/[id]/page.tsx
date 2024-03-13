"use client";
import React, { useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import logo from "@/assets/logos/logo.png";

import {
  IconMicrophone,
  IconMicrophoneOff,
  IconVideo,
  IconVideoOff,
  IconDotsVertical,
  IconMessage,
  IconClock,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import ChatSection from "@/components/interviewe/ChatSection";
import CountdownTimer from "@/components/interviewe/CountDownTimer";
import { API_BASE_URL } from "@/utils/config";
import useSWR from "swr";
import axios from "axios";

type Props = {
  id: string;
};

const Page = (props: any) => {
  const params = useSearchParams();
  const companyLogo = params.get("company_logo");
  const fetcher = (url: string) => {
    const token = localStorage.getItem("attendeeToken");
    const headers = token
      ? { Authorization: `Bearer ${token}` }
      : {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJRCI6Ik9STjM2MiIsImVtYWlsIjoiYW1hem9uQHRlc3QuY29tIiwiZXhwIjoxNzEwMTc5MTE3fQ.oTg3e3m1lvSWr29tgZfFgxr0F7YlmQ2RD7C9mTVg70M`,
        };

    return axios.get(url, { headers }).then((res) => res.data);
  };
  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/interview`,
    fetcher,
  );

  console.log(data);

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = React.useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const clientVdoRef = useRef<HTMLVideoElement | null>(null);
  const [mediaStream, setMediaStream] = React.useState<MediaStream | null>(
    null,
  );
  const [showMessages, setShowMessages] = React.useState(false);
  const [currentQueIndex, setCurrentQueIndex] = React.useState(0);

  // TODO: Replace with actual question links sever links
  const questionlinks = !isLoading && data.data ? data.data.questions : [];

  const handleTogglePlay = () => {
    setIsPlaying((prevIsPlaying) => !prevIsPlaying);

    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current
          .play()
          .catch((error) => console.error("Error playing video:", error));
      }
    }
  };
  React.useEffect(() => {
    if (isVideoEnabled) {
      handleTogglePlay();
    }
    const getUserMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: isVideoEnabled,
          audio: !isMuted,
        });
        setMediaStream(stream);
      } catch (error) {
        console.error("Error accessing user media:", error);
        // Handle errors, show a warning, or prompt the user to enable camera/microphone
      }
    };

    if (isVideoEnabled || isMuted) {
      getUserMedia();
    } else {
      // Stop the existing media stream if both video and audio are disabled
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
        setMediaStream(null);
      }
    }

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isVideoEnabled, isMuted]);

  const handlenextquestion = () => {
    if (currentQueIndex + 1 < questionlinks.length) {
      console.log(currentQueIndex + 1);
      setCurrentQueIndex(currentQueIndex + 1);
    } else {
      alert("No more questions");
    }
  };

  // Set the srcObject of the video element when the media stream is available
  React.useEffect(() => {
    if (clientVdoRef.current) {
      clientVdoRef.current.srcObject = mediaStream;
    }
    console.log("mediaStream", mediaStream);
  }, [mediaStream]);

  return (
    <div className="w-screen h-screen bg-[#121619]  overflow-clip flex justify-between">
      <div className="w-full px-6 relative transition-all duration-200 flex ">
        <div className="absolute top-5 right-0 left-0 z-10  flex items-center justify-center ">
          <div className="  flex justify-between items-center mb-6 px-7 py-2 w-4/5  rounded-full">
            <div className="w-[200px] relative overflow-">
              <img src={companyLogo!} alt="company logo" />
            </div>
            <div className=" flex justify-center items-center space-y-4 flex-col">
              <div>
                <p className="text-gray-500 font-semibold">Powered By</p>
                <div className="w-[150px] relative overflow-clip mx-auto">
                  <Image
                    src={logo}
                    alt="company logo"
                    width={150}
                    height={150}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative px-10  w-full grid grid-cols-1  lg:grid-cols-2 transition-all duration-150 gap-6 ">
          <div className=" w-full h-full flex items-center justify-center">
            {questionlinks[currentQueIndex] ? (
              <video
                key={questionlinks[currentQueIndex]?.video}
                className="h-[70%] w-auto object-cover object-center rounded-xl "
                ref={videoRef}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source
                  src={questionlinks[currentQueIndex].video}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            ) : (
              ""
            )}
          </div>

          <div className=" overflow-clip flex items-center ">
            {isVideoEnabled ? (
              <div className=" w-full object-cover object-center rounded-xl  bg-[#121619] h-[70%] ">
                <video
                  className="h-full w-[80%] object-cover object-center rounded-xl mb-2"
                  ref={clientVdoRef}
                  autoPlay
                  playsInline
                  muted
                ></video>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className=" bg-white rounded-xl  w-full h-[90%] flex items-center justify-center">
                  {" "}
                  Please turn your video onn
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center">
          <div className="flex justify-between items-center my-2 w-3/4 bg-[#121619] rounded-full py-2 ">
            <div className="flex space-x-4 ml-2">
              <button
                className=" px-3 py-1 rounded-lg"
                onClick={() => {
                  alert(
                    "Couln't connect to the server. Please try again later.",
                  );
                }}
              >
                <p className="text-gray-100 flex font-semibold text-xl items-center ">
                  {" "}
                  <p className="mr-2">
                    <IconClock />
                  </p>{" "}
                  Time Remaining: <CountdownTimer initialDuration={300} />
                </p>
              </button>
              <div></div>
            </div>
            <div className="flex space-x-11 justify-self-center">
              <button
                className={`p-4 rounded-lg transition duration-300 ${
                  isMuted ? "bg-red-600 text-white " : " bg-white text-black"
                }`}
                onClick={() => setIsMuted((prevIsMuted) => !prevIsMuted)}
              >
                {isMuted ? (
                  <IconMicrophoneOff size={24} />
                ) : (
                  <IconMicrophone size={24} />
                )}
              </button>
              <button
                className={`p-4 rounded-lg  transition duration-300 ${
                  isVideoEnabled
                    ? "bg-white text-black"
                    : "  bg-red-600 text-white "
                }`}
                onClick={() => setIsVideoEnabled((prev) => !prev)}
              >
                {isVideoEnabled ? (
                  <IconVideo size={24} />
                ) : (
                  <IconVideoOff size={24} />
                )}
              </button>
              <button
                className={`p-4 rounded-lg text-gray-500 bg-white transition duration-300`}
                onClick={() => setShowMessages((prev) => !prev)}
              >
                <IconMessage size={24} />
              </button>
              <button
                className={`p-4 rounded-lg bg-gray-500 text-white transition duration-300`}
              >
                <IconDotsVertical size={24} />
              </button>
            </div>
            <div className="flex space-x-4">
              <button
                className="bg-white px-3 py-1 rounded-lg"
                onClick={() => {
                  handlenextquestion();
                }}
              >
                <p className="text-black font-semibold">Next Question</p>
              </button>
              <button
                className="bg-red-700 px-3 py-1 rounded-lg"
                onClick={() => {
                  alert(
                    "Couln't connect to the server. Please try again later.",
                  );
                }}
              >
                <p className="text-white font-semibold">Exit Interview</p>
              </button>
              <div></div>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {showMessages && (
          <motion.div
            className="slide-content"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          >
            <div className="h-full max-w-[350px] w-full ">
              <ChatSection />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
