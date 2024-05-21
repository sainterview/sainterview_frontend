"use client";
import React, { useRef, useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
import Link from "next/link";

type Props = {
  id: string;
};

const Page = (props: any) => {
  const params = useSearchParams();
  const companyLogo = params.get("company_logo");
  const pathname = usePathname();
  const segments = pathname.split("/");
  const interview_id = segments.length >= 3 ? segments[3] : null;

  const fetcher = (url: string) => {
    const token = localStorage.getItem("attendeeToken");
    const headers = token
      ? { Authorization: `Bearer ${token}`, "Access-Control-Allow-Origin": "*" }
      : {
          Authorization: `Bearer `,
        };

    return axios.get(url, { headers }).then((res) => res.data);
  };

  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/interview/${interview_id}`,
    fetcher,
  );

  const [recognition, setRecognition] = React.useState<any>();
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = React.useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clientVdoRef = useRef<HTMLVideoElement | null>(null);
  const [mediaStream, setMediaStream] = React.useState<MediaStream | null>(
    null,
  );
  const [audioBlob, setAudioBlob] = React.useState<Blob | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const [showMessages, setShowMessages] = React.useState(false);
  const [recognizedSpeech, setRecognizedSpeech] = React.useState("");
  const [currentQueIndex, setCurrentQueIndex] = React.useState(0);
  const [timeRemaining, setTimeRemaining] = React.useState(900); // 15 mins
  const [ModalData, setModalData] = React.useState({
    isOpen: false,
    type: "MEDIA_NOT_ENABLED",
  });
  const [exitModal, setInterviewExitModal] = React.useState(false);
  const router = useRouter();

  const questionlinks =
    !isLoading && data && data.data && data.data.questions
      ? data.data.questions
      : [];

  console.log(questionlinks);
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
  function startSpeechRecognition() {
    // Check for browser support
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.log("Sorry, your browser does not support Speech Recognition.");
      return;
    }

    // Create a new instance of SpeechRecognition
    const recognitionInstance = new SpeechRecognition();

    // Set the recognition mode to continuous
    recognitionInstance.continuous = true;

    console.log("start Speech Recognition");

    // Create a variable to store the transcriptions
    let finalTranscript = "";

    // Event handler for the 'result' event
    recognitionInstance.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      setRecognizedSpeech(finalTranscript);
    };

    // Start the speech recognition service
    recognitionInstance.start();
    setRecognition(recognitionInstance);
  }

  function stopSpeechRecognition() {
    if (recognition) {
      recognition.stop();
    }
    console.log("stopSpeechRecognition");
  }

  const startRecording = (): any => {
    const constraints = { audio: true };
    navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
      mediaRecorder.current = new MediaRecorder(stream, {
        mimeType: "audio/webm",
      });
      let chunks: Blob[] = [];
      mediaRecorder.current.ondataavailable = (e) => {
        chunks.push(e.data);
      };
      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(chunks, { type: "audio/webm" });
        setAudioBlob(audioBlob);
      };
      mediaRecorder.current.start();
    });
  };

  const stopRecording = () => {
    stopSpeechRecognition();
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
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
  }, [isVideoEnabled]);

  const handlenextquestion = async () => {
    if (currentQueIndex + 1 <= questionlinks.length) {
      stopRecording();
      setModalData({ type: "NEXT_QUESTION", isOpen: true });
      const formData = new FormData();
      if (!audioBlob) {
        setTimeout(() => {
          setModalData({ type: "NO_AUDIO", isOpen: false });
        }, 3000);
      }
      formData.append("audio", audioBlob!);
      formData.append("interview_id", `${interview_id}`);
      formData.append("recognized_text", `${recognizedSpeech}`);
      formData.append("question_id", questionlinks[currentQueIndex].id);

      console.log(formData);
      console.log(audioBlob);

      try {
        const token = localStorage.getItem("attendeeToken");
        await axios
          .post(`${API_BASE_URL}/upload`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          })
          .then((data) => {
            if (data.status === 200) {
              // stopSpeechRecognition();
              setIsMuted(true);
              setRecognizedSpeech("");
              console.log("Audio uploaded successfully");
              setModalData({ type: "NEXT_QUESTION", isOpen: false });
              if (currentQueIndex === questionlinks.length - 2) {
                setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
              } else {
                setCurrentQueIndex((prevIndex) => {
                  const newIndex = prevIndex + 1;
                  return newIndex;
                });
              }
              setTimeRemaining(900);
              if (questionlinks[currentQueIndex].audio != "") {
                console.log(questionlinks[currentQueIndex].audio);
                let audio = new Audio(questionlinks[currentQueIndex].audio);
                audio.play();
              }
              setAudioBlob(null);
              startRecording();
            } else {
              localStorage.removeItem("attendeeToken");
              alert(
                "You have encountered an error. Please contact the administrator",
              );
              router.replace(`/take-interview/${interview_id}/verify`);
            }
          });
      } catch (error) {
        console.error("Error uploading audio:", error);

        // TODO: Remove
        setCurrentQueIndex((prevIndex) => {
          const newIndex = prevIndex + 1;
          return newIndex;
        });
        setTimeRemaining(900);
        if (questionlinks[currentQueIndex].audio != "") {
          console.log(questionlinks[currentQueIndex].audio);
          let audio = new Audio(questionlinks[currentQueIndex].audio);
          audio.play();
        }
        setAudioBlob(null);
        startRecording();
      }
    } else {
      setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
      navigator.mediaDevices
        .getUserMedia({ video: false, audio: false })
        .then((stream) => {
          console.log("Media turned off");
        })
        .catch((error) => {
          console.error("Error turning off media permissions:", error);
        });
    }
  };

  const handleExit = () => {
    setInterviewExitModal(true);
  };

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      if (!ModalData) {
        // Check if modal is closed
        setTimeRemaining((prevTimeRemaining) => {
          // Clearer logic for the timer update
          const newTimeRemaining = prevTimeRemaining - 1;
          if (newTimeRemaining <= 0) {
            clearInterval(intervalId);
            handlenextquestion();
          }
          return newTimeRemaining;
        });
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [currentQueIndex, handlenextquestion, ModalData]);

  // Set the srcObject of the video element when the media stream is available
  React.useEffect(() => {
    if (clientVdoRef.current) {
      clientVdoRef.current.srcObject = mediaStream;
    }
    return () => {
      if (
        mediaRecorder.current &&
        mediaRecorder.current.state === "recording"
      ) {
        mediaRecorder.current.stop();
      }
    };
  }, [mediaStream]);

  React.useEffect(() => {
    const token = localStorage.getItem("attendeeToken");
    if (!token) {
      router.push(`/take-interview/${interview_id}/verify`);
    }
    startRecording();
    const checkMediaPermissions = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        stream.getTracks().forEach((track) => track.stop()); // Immediately stop
      } catch (error) {
        console.error("Error accessing media devices:", error);
        setModalData({ ...ModalData, isOpen: true });
      }
    };

    checkMediaPermissions();
  }, []);

  React.useEffect(() => {
    if (videoRef) {
      videoRef?.current?.play();
    }
  }, [currentQueIndex]);

  React.useEffect(() => {
    if (questionlinks[0]) {
      if (questionlinks[0].audio != "") {
        console.log(questionlinks[currentQueIndex].audio);
        let audio = new Audio(questionlinks[0].audio);
        audio.play();
        console.log("audio block");
        setCurrentQueIndex((prevIndex) => {
          const newIndex = prevIndex + 1;
          return newIndex;
        });
      }
    }
    // console.log(questionlinks)
  }, [isLoading]);

  // React.useEffect(() => {
  //   if (!isMuted) {
  //     startSpeechRecognition();
  //   } else {
  //     stopSpeechRecognition();
  //   }
  // }, [isMuted, currentQueIndex]);

  // console.log(questionlinks[currentQueIndex]?.audio)

  // let audio = new Audio(questionlinks[currentQueIndex]?.audio);

  const handleInterviewCancel = () => {
    setInterviewExitModal(false);
  };
  const handleInterviewExit = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });
      console.log("Media permissions turned off");
      stream.getTracks().forEach((track) => track.stop());
      router.push(`/take-interview/${interview_id}/verify`);
      setInterviewExitModal(false);
    } catch (error) {
      console.error("Error turning off media permissions:", error);
    }
  };

  return (
    <div className="w-screen h-screen bg-[#121619]  overflow-clip flex justify-between">
      {ModalData.isOpen && (
        <MediaPermissionsModal
          type={ModalData.type}
          indterviewiD={interview_id}
        />
      )}
      {exitModal && (
        <InterviewExitModal
          indterviewiD={interview_id}
          handleCancel={handleInterviewCancel}
          handleExit={handleInterviewExit}
        />
      )}
      <div className="w-full px-6 relative transition-all duration-200 flex ">
        <div className="absolute top-5 right-0 left-0 z-10  flex items-center justify-center ">
          <div className="  flex justify-between items-center mb-6 px-7 py-2 w-4/5  rounded-full">
            <div className="w-[200px] relative overflow-">
              {data?.data.profile_pic ? (
                <img src={data.data.profile_pic} alt="company logo" />
              ) : (
                <div className="text-white">No Logo</div>
              )}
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
            {questionlinks[currentQueIndex]?.video ? (
              <video
                key={questionlinks[currentQueIndex]?.video}
                className="h-[70%] w-auto object-cover object-center rounded-xl "
                ref={videoRef}
                autoPlay
                poster={data?.data.avatar?.thumbnail_path}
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
              <div className="h-[70%] w-auto object-cover object-center rounded-xl animate-pulse"></div>
            )}

            {questionlinks[currentQueIndex]?.audio != "" ? (
              <div>
                <audio
                  autoPlay
                  onPlay={(e) => {
                    console.log(e + "audio data");
                  }}
                  ref={audioRef}
                >
                  <source
                    src={questionlinks[currentQueIndex]?.audio}
                    type="audio/mpeg"
                  />
                </audio>
                {/* <iframe src={questionlinks[currentQueIndex]?.audio} allow="autoplay" ></iframe> */}
              </div>
            ) : (
              <div></div>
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
                    ? "bg-gray-400 text-black"
                    : "bg-red-600 text-white "
                }`}
                onClick={() => setIsVideoEnabled((prev) => !prev)}
                disabled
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
                  handleExit();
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
              <ChatSection
                questions={questionlinks}
                currentQuestionIndex={currentQueIndex}
                recognizedText={recognizedSpeech}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;

const InterviewExitModal = ({
  indterviewiD,
  handleCancel,
  handleExit,
}: {
  indterviewiD: string | null;
  handleCancel: () => void;
  handleExit: () => void;
}) => {
  const router = useRouter();

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[99999999]">
      <div className="bg-white p-6 py-10 rounded-lg w-1/4 flex items-center justify-evenly flex-col text-2xl gap-10">
        <p className="text-xl font-medium text-center">Exit the interview ?</p>
        <div className="w-full center gap-5">
          <button
            onClick={handleExit}
            className="w-1/3 text-center py-2 rounded-xl text-white bg-blue-500 text-2xl"
          >
            Yes
          </button>
          <button
            onClick={handleCancel}
            className="w-1/3 text-center py-2 rounded-xl text-white bg-red-500 text-2xl"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

const MediaPermissionsModal = ({
  type,
  indterviewiD,
}: {
  type: string;
  indterviewiD: string | null;
}) => {
  let message = "";
  let buttonText = null;
  let buttonLink = null;

  switch (type) {
    case "MEDIA_NOT_ENABLED":
      message =
        "Please enable microphone and camera access to proceed with the interview.";
      buttonText = null;
      buttonLink = null;
      break;
    case "SAVING_ANSWER":
      message = "Please wait while we save your answer.";
      buttonText = null;
      buttonLink = null;
      break;
    case "NO_AUDIO":
      message = "Please Answer Once Again. No audio  Was Recorded";
      buttonText = null;
      buttonLink = null;
      break;
    case "INTERVIEW_FINISH":
      message = "No more questions. Would you like to end the interview?";
      buttonText = "Yes";
      buttonLink = `/take-interview/${indterviewiD}/verify`;
      break;
    default:
      message = "Saving Your Answer";
  }

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[99999999]">
      <div className="bg-white p-6 py-10 rounded-lg w-1/4 flex items-center justify-evenly flex-col text-2xl gap-10">
        <p className="text-xl font-medium text-center">{message}</p>
        {buttonText && buttonLink && (
          <Link
            href={buttonLink}
            className="w-1/3 text-center py-2 rounded-xl text-white bg-blue-500 text-2xl"
          >
            {buttonText}
          </Link>
        )}
      </div>
    </div>
  );
};
