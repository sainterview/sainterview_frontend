"use client";
import React, { useCallback, useEffect, useRef } from "react";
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
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

type Props = {
  id: string;
};

const Page = (props: any) => {
  const params = useSearchParams();
  // const companyLogo = params.get("company_logo");
  const pathname = usePathname();
  const segments = pathname.split("/");
  const { logout } = useAuth();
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
  const [isVideoEnabled, setIsVideoEnabled] = React.useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clientVdoRef = useRef<HTMLVideoElement | null>(null);
  const [mediaStream, setMediaStream] = React.useState<MediaStream | null>(
    null,
  );
  const [audioBlob, setAudioBlob] = React.useState<Blob>();
  const [videoBlob, setVideoBlob] = React.useState<Blob>();
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const videoRecorder = useRef<MediaRecorder | null>(null);
  const [showMessages, setShowMessages] = React.useState(false);
  const [recognizedSpeech, setRecognizedSpeech] = React.useState("");
  const [currentQueIndex, setCurrentQueIndex] = React.useState(0);
  const [timeRemaining, setTimeRemaining] = React.useState(900);
  const [ModalData, setModalData] = React.useState({
    isOpen: false,
    type: "MEDIA_NOT_ENABLED",
  });
  const [exitModal, setInterviewExitModal] = React.useState(false);
  const [questionlinks, setQuestionLinks] = React.useState<any[]>([]);

  const router = useRouter();

  React.useEffect(() => {
    if (data && data.data && data.data.questions) {
      setQuestionLinks(data.data.questions);
    }
  }, [data]);

  console.log(questionlinks);

  const handleTogglePlay = () => {
    setIsPlaying((prevIsPlaying) => !prevIsPlaying);

    // Toggle video playback
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current
          .play()
          .catch((error) => console.error("Error playing video:", error));
      }
    }

    // Toggle audio playback
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error);
        });
      }
    }
  };

  // function startSpeechRecognition() {
  //   const SpeechRecognition =
  //     (window as any).SpeechRecognition ||
  //     (window as any).webkitSpeechRecognition;
  //   if (!SpeechRecognition) {
  //     console.log("Sorry, your browser does not support Speech Recognition.");
  //     return;
  //   }

  //   // Create a new instance of SpeechRecognition
  //   const recognitionInstance = new SpeechRecognition();

  //   // Set the recognition mode to continuous
  //   recognitionInstance.continuous = true;

  //   console.log("start Speech Recognition");

  //   // Create a variable to store the transcriptions
  //   let finalTranscript = "";

  //   // Event handler for the 'result' event
  //   recognitionInstance.onresult = (event: any) => {
  //     for (let i = event.resultIndex; i < event.results.length; i++) {
  //       if (event.results[i].isFinal) {
  //         finalTranscript += event.results[i][0].transcript;
  //       }
  //     }
  //     setRecognizedSpeech(finalTranscript);
  //   };

  //   // Start the speech recognition service
  //   recognitionInstance.start();
  //   setRecognition(recognitionInstance);
  // }

  // function stopSpeechRecognition() {
  //   if (recognition) {
  //     recognition.stop();
  //   }
  //   console.log("stopSpeechRecognition");
  // }

  const startRecording = () => {
    const audioChunks: BlobPart[] = [];
    const videoChunks: BlobPart[] = [];

    const startVideoRecording = () => {
      const videoConstraints: MediaStreamConstraints = {
        video: true,
        audio: true,
      };

      navigator.mediaDevices
        .getUserMedia(videoConstraints)
        .then((mediaStream: MediaStream) => {
          const videoTrack: MediaStreamTrack = mediaStream.getVideoTracks()[0];
          const audioTrack: MediaStreamTrack = mediaStream.getAudioTracks()[0];

          // Combine video and audio tracks into a new MediaStream
          const combinedStream: MediaStream = new MediaStream([
            videoTrack,
            audioTrack,
          ]);

          const audioStream: MediaStream = new MediaStream([audioTrack]);

          mediaRecorder.current = new MediaRecorder(audioStream, {
            mimeType: "audio/webm",
          });

          mediaRecorder.current.ondataavailable = (e) => {
            audioChunks.push(e.data);
          };

          mediaRecorder.current.onstop = () => {
            const audioBlob: Blob = new Blob(audioChunks, {
              type: "audio/webm",
            });
            setAudioBlob(audioBlob);
          };

          mediaRecorder.current.start();

          // Create MediaRecorder with combined MediaStream
          videoRecorder.current = new MediaRecorder(combinedStream, {
            mimeType: "video/webm",
          });

          videoRecorder.current.ondataavailable = (e) => {
            videoChunks.push(e.data);
          };

          videoRecorder.current.onstop = () => {
            const videoBlob: Blob = new Blob(videoChunks, {
              type: "video/webm",
            });
            setVideoBlob(videoBlob);
          };

          videoRecorder.current.start(); // Start recording
        })
        .catch((err) => {
          console.error(
            "Error accessing media devices for video and audio: ",
            err,
          );
        });
    };
    // startAudioRecording();
    startVideoRecording();
  };

  const stopRecording = () => {
    // stopSpeechRecognition();
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
    }
    if (videoRecorder.current && videoRecorder.current.state === "recording") {
      videoRecorder.current.stop();
    }
  };

  React.useEffect(() => {
    const getUserMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: isVideoEnabled,
          audio: !isMuted,
        });
        setMediaStream(stream);
      } catch (error) {
        console.error("Error accessing user media:", error);
      }
    };

    if (isVideoEnabled || isMuted) {
      getUserMedia();
    } else {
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
    if (currentQueIndex <= questionlinks.length) {
      stopRecording();
      setModalData({ type: "NEXT_QUESTION", isOpen: true });
      const formData = new FormData();
      if (!audioBlob || !videoBlob) {
        setTimeout(() => {
          setModalData({ type: "NO_AUDIO", isOpen: false });
        }, 3000);
      }
      formData.append("audio", audioBlob!);
      formData.append("video", videoBlob!);
      formData.append("interview_id", `${interview_id}`);
      // formData.append("recognized_text", `${recognizedSpeech}`);
      formData.append("question_id", questionlinks[currentQueIndex].id);

      const interviewDataresponse = {
        audio: audioBlob!,
        video: videoBlob!,
        interview_id: `${interview_id}`,
        // recognized_text: `${recognizedSpeech}`,
        question_id: questionlinks[currentQueIndex].id,
      };
      console.log(interviewDataresponse, "interviewResponse");

      try {
        const token = localStorage.getItem("attendeeToken");
        await axios
          .post(`${API_BASE_URL}/attendee/response`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          })
          .then((data) => {
            if (data.status === 200) {
              setIsMuted(true);
              setRecognizedSpeech("");
              console.log("Audio uploaded successfully");
              setModalData({ type: "NEXT_QUESTION", isOpen: false });
              if (currentQueIndex + 1 == questionlinks.length) {
                setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
              } else {
                setCurrentQueIndex((prevIndex) => {
                  const nextIndex = prevIndex + 1;
                  if (nextIndex <= questionlinks.length) {
                    return nextIndex;
                  } else {
                    return prevIndex;
                  }
                });
                console.log("currentQueue in else " + currentQueIndex);
                console.log(
                  "questionlinks.length in else " + questionlinks.length,
                );
                setTimeRemaining(900);
                console.log(
                  questionlinks[currentQueIndex],
                  "audio to be played",
                );
                startRecording();
              }
            } else {
              toast.error(
                "You have encountered an error. Please contact the administrator",
              );
              setTimeout(() => {
                logout();
              }, 3000);
              setModalData({ type: "NEXT_QUESTION", isOpen: false });
              if (currentQueIndex + 1 == questionlinks.length) {
                setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
              } else {
                setCurrentQueIndex((prevIndex) => {
                  const nextIndex = prevIndex + 1;
                  if (nextIndex <= questionlinks.length) {
                    return nextIndex;
                  } else {
                    return prevIndex;
                  }
                });
                console.log("currentQueue in else " + currentQueIndex);
                console.log(
                  "questionlinks.length in else " + questionlinks.length,
                );
                setTimeRemaining(900);
                console.log(
                  questionlinks[currentQueIndex],
                  "audio to be played",
                );
                startRecording();
              }
            }
          });
      } catch (error) {
        console.error("Error uploading audio:", error);
        setModalData({ type: "NEXT_QUESTION", isOpen: false });
        if (currentQueIndex + 1 == questionlinks.length) {
          setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
        } else {
          setCurrentQueIndex((prevIndex) => {
            const nextIndex = prevIndex + 1;
            if (nextIndex <= questionlinks.length) {
              return nextIndex;
            } else {
              return prevIndex;
            }
          });
          console.log("currentQueue in else " + currentQueIndex);
          console.log("questionlinks.length in else " + questionlinks.length);
          setTimeRemaining(900);
          console.log(questionlinks[currentQueIndex], "audio to be played");
          startRecording();
        }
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

  const handleUserVideo = async () => {
    setIsVideoEnabled((prev) => !prev);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      stream.getTracks().forEach((track) => track.stop());
    } catch (error) {
      console.error("Error accessing media devices:", error);
      setModalData({ ...ModalData, isOpen: true });
    }
  };

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      if (!ModalData) {
        setTimeRemaining((prevTimeRemaining) => {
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
      if (
        videoRecorder.current &&
        videoRecorder.current.state === "recording"
      ) {
        videoRecorder.current.stop();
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
        stream.getTracks().forEach((track) => track.stop());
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
    startRecording();
  }, [currentQueIndex]);

  // React.useEffect(() => {
  //   if (!isMuted) {
  //     startSpeechRecognition();
  //   } else {
  //     stopSpeechRecognition();
  //   }
  // }, [isMuted, currentQueIndex]);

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
      logout();
      setInterviewExitModal(false);
    } catch (error) {
      console.error("Error turning off media permissions:", error);
    }
  };

  return (
    <div className="w-screen h-screen bg-[#121619]  overflow-clip flex justify-between">
      {ModalData.isOpen && <MediaPermissionsModal type={ModalData.type} />}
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
              {data?.data?.company_profile ? (
                <Image
                  src={data.data.company_profile}
                  alt="company logo"
                  width={150}
                  height={100}
                  className="bg-white"
                />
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
                className="h-[70%] w-auto object-cover object-center rounded-xl"
                ref={videoRef}
                autoPlay
                poster={data?.data.avatar?.thumbnail_path}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source
                  src={questionlinks[currentQueIndex]?.video}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="h-[70%] w-auto object-cover object-center rounded-xl animate-pulse"></div>
            )}

            {questionlinks[currentQueIndex]?.audio != null ? (
              <div>
                <audio
                  key={questionlinks[currentQueIndex]?.audio}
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
              </div>
            ) : (
              <div></div>
            )}
          </div>

          <div className=" overflow-clip flex items-center ">
            {isVideoEnabled ? (
              <div className=" w-full object-cover object-center rounded-xl  bg-[#121619] h-[70%] ">
                <video
                  className="h-full w-auto object-cover object-center rounded-xl mb-2"
                  ref={clientVdoRef}
                  autoPlay
                  playsInline
                  muted
                ></video>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className=" bg-white rounded-xl  w-full h-[70%] flex items-center justify-center">
                  {" "}
                  Please turn on your camera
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
                  <p className="mr-2">
                    <IconClock />
                  </p>
                  Time Remaining:{" "}
                  <CountdownTimer
                    initialDuration={1800}
                    indterview_id={interview_id}
                  />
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
                    : "bg-red-600 text-white "
                }`}
                onClick={() => handleUserVideo()}
              >
                {isVideoEnabled ? (
                  <IconVideo size={24} />
                ) : (
                  <IconVideoOff size={24} />
                )}
              </button>
              <button
                className={`p-4 rounded-lg text-black bg-white transition duration-300`}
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

const MediaPermissionsModal = ({ type }: { type: string }) => {
  let message = "";
  let buttonText: string | null = null;
  const { logout } = useAuth();

  switch (type) {
    case "MEDIA_NOT_ENABLED":
      message =
        "Please enable microphone and camera access to proceed with the interview.";
      break;
    case "SAVING_ANSWER":
      message = "Please wait while we save your answer.";
      break;
    case "NO_AUDIO":
      message = "Please answer once again. No audio was recorded.";
      break;
    case "INTERVIEW_FINISH":
      message = "No more questions. Would you like to end the interview?";
      buttonText = "Yes";
      break;
    default:
      message = "Saving Your Answer";
  }

  const handleButtonClick = () => {
    logout();
  };

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[99999999]">
      <div className="bg-white p-6 py-10 rounded-lg w-1/4 flex items-center justify-evenly flex-col text-2xl gap-10">
        <p className="text-xl font-medium text-center">{message}</p>
        {buttonText && (
          <button
            onClick={handleButtonClick}
            className="w-1/3 text-center py-2 rounded-xl text-white bg-blue-500 text-2xl"
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
};
