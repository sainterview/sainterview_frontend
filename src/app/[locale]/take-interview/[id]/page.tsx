"use client";
import logo from "@/assets/logos/logo.png";
import ChatSection from "@/components/interviewe/ChatSection";
import CountdownTimer from "@/components/interviewe/CountDownTimer";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/utils/config";
import {
  IconClock,
  IconDotsVertical,
  IconMessage,
  IconMicrophone,
  IconMicrophoneOff,
} from "@tabler/icons-react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useRef } from "react";
import toast from "react-hot-toast";
import useSWR from "swr";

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

  const [mounted, setMounted] = React.useState(false);

  // Fix hydration error
  React.useEffect(() => {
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

  const { data, error, isLoading } = useSWR(
    mounted ? `${API_BASE_URL}/interview/${interview_id}` : null,
    fetcher,
  );

  const [recognition, setRecognition] = React.useState<any>();
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = React.useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Removed clientVdoRef for video preview removal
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
  const [isRecorderReady, setIsRecorderReady] = React.useState(false);
  const [pendingQuestionChange, setPendingQuestionChange] =
    React.useState(false);

  const router = useRouter();

  React.useEffect(() => {
    if (data && data.data && data.data.questions) {
      setQuestionLinks(data.data.questions);

      // Debug: Log the structure of questions to understand available properties
      console.log("Questions data structure:", data.data.questions);
      if (data.data.questions.length > 0) {
        console.log(
          "First question properties:",
          Object.keys(data.data.questions[0]),
        );
        console.log("First question:", data.data.questions[0]);
      }
    }
  }, [data]);

  // Debug: Log when the entire interview data changes
  React.useEffect(() => {
    if (data) {
      console.log("Complete interview data:", data);
      console.log("Data.data:", data.data);
    }
  }, [data]);

  console.log("Current question links:", questionlinks);
  console.log("Current question index:", currentQueIndex);
  console.log("Current question:", questionlinks[currentQueIndex]);

  // Initialize media stream on component mount
  React.useEffect(() => {
    const initializeMediaStream = async () => {
      try {
        console.log("Initializing media stream...");
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setMediaStream(stream);
        console.log("Media stream initialized successfully");

        // Close media permission modal if it was open
        if (ModalData.isOpen && ModalData.type === "MEDIA_NOT_ENABLED") {
          setModalData({ type: "MEDIA_NOT_ENABLED", isOpen: false });
        }
      } catch (error) {
        console.error("Error initializing media stream:", error);
        setModalData({ type: "MEDIA_NOT_ENABLED", isOpen: true });
      }
    };

    if (mounted) {
      initializeMediaStream();
    }
  }, [mounted]);

  // Auto-play audio when question changes - DISABLED to prevent interference
  // Audio playback is now handled in the question initialization logic
  // React.useEffect(() => {
  //   if (questionlinks[currentQueIndex] && audioRef.current) {
  //     const audioUrl = questionlinks[currentQueIndex]?.video_url ||
  //                      questionlinks[currentQueIndex]?.audio_url ||
  //                      questionlinks[currentQueIndex]?.audio;

  //     if (audioUrl) {
  //       // Small delay to ensure audio element is ready
  //       setTimeout(() => {
  //         if (audioRef.current) {
  //           audioRef.current.play().catch((error) => {
  //             // If autoplay fails due to browser policy, log it but don't break the app
  //             if (error.name === 'NotAllowedError') {
  //               console.log("Autoplay prevented by browser policy. User interaction required.");
  //             }
  //           });
  //         }
  //       }, 500);
  //     }
  //   }
  // }, [currentQueIndex, questionlinks]);

  // Toggle audio playback function
  const handleTogglePlay = () => {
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

  const startRecording = async () => {
    console.log("Starting recording...");

    if (!mediaStream) {
      console.error("Media stream not available");
      setIsRecorderReady(false);
      return;
    }

    // Clear previous blobs at the start of new recording
    setAudioBlob(undefined);
    setVideoBlob(undefined);
    setIsRecorderReady(false);

    const audioChunks: BlobPart[] = [];
    const videoChunks: BlobPart[] = [];

    try {
      // Get tracks from the existing media stream
      const audioTrack = mediaStream.getAudioTracks()[0];
      const videoTrack = mediaStream.getVideoTracks()[0];

      if (!audioTrack || !videoTrack) {
        console.error("Audio or video track not available");
        setIsRecorderReady(false);
        return;
      }

      // Create separate streams for audio and video recording
      const audioStream = new MediaStream([audioTrack]);
      const combinedStream = new MediaStream([videoTrack, audioTrack]);

      // Setup audio recorder
      mediaRecorder.current = new MediaRecorder(audioStream, {
        mimeType: "audio/webm",
      });

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunks.push(e.data);
          console.log("Audio chunk received:", e.data.size, "bytes");
        }
      };

      mediaRecorder.current.onstop = () => {
        if (audioChunks.length > 0) {
          const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
          console.log(
            "Audio recording stopped. Blob size:",
            audioBlob.size,
            "bytes",
          );
          setAudioBlob(audioBlob);
        } else {
          console.warn("No audio chunks available");
        }
      };

      mediaRecorder.current.onerror = (e) => {
        console.error("Audio recorder error:", e);
        setIsRecorderReady(false);
      };

      // Setup video recorder
      videoRecorder.current = new MediaRecorder(combinedStream, {
        mimeType: "video/webm",
      });

      videoRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          videoChunks.push(e.data);
          console.log("Video chunk received:", e.data.size, "bytes");
        }
      };

      videoRecorder.current.onstop = () => {
        if (videoChunks.length > 0) {
          const videoBlob = new Blob(videoChunks, { type: "video/webm" });
          console.log(
            "Video recording stopped. Blob size:",
            videoBlob.size,
            "bytes",
          );
          setVideoBlob(videoBlob);
        } else {
          console.warn("No video chunks available");
        }
      };

      videoRecorder.current.onerror = (e) => {
        console.error("Video recorder error:", e);
        setIsRecorderReady(false);
      };

      // Start recording
      mediaRecorder.current.start(100);
      videoRecorder.current.start(100);

      // Wait a moment to ensure recording has started
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Verify recording is actually active
      if (
        mediaRecorder.current.state === "recording" &&
        videoRecorder.current.state === "recording"
      ) {
        console.log("Recording started successfully");
        setIsRecorderReady(true);
      } else {
        console.error("Recording failed to start properly");
        setIsRecorderReady(false);
      }
    } catch (error) {
      console.error("Error setting up recorders:", error);
      setIsRecorderReady(false);
    }
  };

  const stopRecording = () => {
    console.log("Stopping recording...");

    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
      console.log("Audio recording stopped");
    }

    if (videoRecorder.current && videoRecorder.current.state === "recording") {
      videoRecorder.current.stop();
      console.log("Video recording stopped");
    }
  };

  React.useEffect(() => {
    const getUserMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true, // Keep video for recording, just remove preview
          audio: !isMuted,
        });
        setMediaStream(stream);
      } catch (error) {
        console.error("Error accessing user media:", error);
      }
    };

    // Only update if muted state changes and we need to refresh stream
    if (!isMuted) {
      getUserMedia();
    }

    return () => {
      // Cleanup will be handled in main cleanup effect
    };
  }, [isMuted]);

  const handlenextquestion = async () => {
    console.log(
      "handlenextquestion called, currentQueIndex:",
      currentQueIndex,
      "questionlinks.length:",
      questionlinks.length,
    );

    if (currentQueIndex < questionlinks.length) {
      stopRecording();
      setModalData({ type: "SAVING_ANSWER", isOpen: true });

      // Wait for recording to stop and blobs to be available with multiple checks
      let retryCount = 0;
      const maxRetries = 10;

      while ((!audioBlob || !videoBlob) && retryCount < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        retryCount++;
        console.log(`Waiting for blobs... retry ${retryCount}/${maxRetries}`, {
          audioBlob: !!audioBlob,
          videoBlob: !!videoBlob,
        });
      }

      if (!audioBlob || !videoBlob) {
        console.error("Audio or video blob is missing after retries", {
          audioBlob,
          videoBlob,
        });
        setModalData({ type: "NO_AUDIO", isOpen: true });
        setTimeout(() => {
          setModalData({ type: "NO_AUDIO", isOpen: false });
        }, 3000);
        return;
      }

      // Validate blob sizes
      if (audioBlob.size === 0 || videoBlob.size === 0) {
        console.error("Audio or video blob is empty", {
          audioSize: audioBlob.size,
          videoSize: videoBlob.size,
        });
        setModalData({ type: "NO_AUDIO", isOpen: true });
        setTimeout(() => {
          setModalData({ type: "NO_AUDIO", isOpen: false });
        }, 3000);
        return;
      }

      const formData = new FormData();
      formData.append("audio", audioBlob, "audio.webm");
      formData.append("video", videoBlob, "video.webm");
      formData.append("interview_id", `${interview_id}`);
      formData.append("question_id", questionlinks[currentQueIndex].id);

      console.log(
        "Uploading response for question:",
        questionlinks[currentQueIndex].id,
      );
      console.log("FormData contents:", {
        audio: audioBlob.size + " bytes",
        video: videoBlob.size + " bytes",
        interview_id: interview_id,
        question_id: questionlinks[currentQueIndex].id,
      });

      try {
        const token = localStorage.getItem("attendeeToken");
        if (!token) {
          throw new Error("No attendee token found");
        }

        const response = await axios.post(
          `${API_BASE_URL}/attendee/response`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
            timeout: 30000, // 30 second timeout
          },
        );

        console.log("Response upload result:", response.status, response.data);

        if (response.status === 200) {
          setIsMuted(true);
          setRecognizedSpeech("");

          // Clear previous blobs
          setAudioBlob(undefined);
          setVideoBlob(undefined);

          console.log("Response uploaded successfully");

          if (currentQueIndex + 1 >= questionlinks.length) {
            setModalData({ type: "SAVING_ANSWER", isOpen: false });
            setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
          } else {
            console.log(
              "Moving to next question, ensuring recorder is ready...",
            );

            // Prepare for next question with proper recorder setup
            // Note: prepareNextQuestion handles the modal state
            await prepareNextQuestion();
          }
        } else {
          throw new Error(`Upload failed with status: ${response.status}`);
        }
      } catch (error) {
        console.error("Error uploading response:", error);
        if (axios.isAxiosError(error)) {
          console.error("Response data:", error.response?.data);
          console.error("Response status:", error.response?.status);
          if (error.code === "ECONNABORTED") {
            toast.error(
              "Upload timeout. Please check your connection and try again.",
            );
          } else {
            toast.error("Failed to upload response. Please try again.");
          }
        } else {
          toast.error("Failed to upload response. Please try again.");
        }
        setModalData({ type: "SAVING_ANSWER", isOpen: false });
      }
    } else {
      setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
    }
  };

  // New function to properly prepare the next question with recorder setup
  const prepareNextQuestion = async () => {
    try {
      console.log(
        "Preparing next question - Adding 10 second processing delay...",
      );

      // Add 10 second delay for audio processing and setup
      setModalData({ type: "SAVING_ANSWER", isOpen: true });
      await new Promise((resolve) => setTimeout(resolve, 10000)); // 10 second delay

      console.log("Processing delay completed, setting up recorder...");

      // Reset recorder state
      setIsRecorderReady(false);

      // Calculate next question index
      const nextQuestionIndex = currentQueIndex + 1;

      console.log(
        "Moving from question",
        currentQueIndex,
        "to question",
        nextQuestionIndex,
      );

      // Move to next question
      setCurrentQueIndex(nextQuestionIndex);
      setTimeRemaining(900);

      // Wait for state update to propagate
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Start recording for next question
      console.log("Starting recording for next question...");
      await startRecording();

      // Wait for recorder to be ready
      let waitCount = 0;
      const maxWait = 25; // 5 seconds max wait

      while (!isRecorderReady && waitCount < maxWait) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        waitCount++;
        console.log(
          `Waiting for recorder to be ready... ${waitCount}/${maxWait}`,
        );
      }

      if (!isRecorderReady) {
        console.error("Recorder failed to initialize for next question");
        // Only show media permission modal if we don't have media stream
        if (!mediaStream) {
          showMediaPermissionModal();
        } else {
          console.error(
            "Recorder initialization failed for next question despite having media stream",
          );
        }
        return;
      }

      console.log("Recorder is ready for next question, now playing audio");

      // Now that recording is ready, load and play the question audio
      if (questionlinks[nextQuestionIndex]) {
        const audioUrl =
          questionlinks[nextQuestionIndex]?.video_url ||
          questionlinks[nextQuestionIndex]?.audio_url ||
          questionlinks[nextQuestionIndex]?.audio;

        if (audioRef.current && audioUrl) {
          audioRef.current.src = audioUrl;
          audioRef.current.load();
          await audioRef.current.play();
          console.log(
            "Audio loaded and playing for next question:",
            nextQuestionIndex,
          );
        }
      }

      // Hide saving modal only after everything is ready
      setModalData({ type: "SAVING_ANSWER", isOpen: false });

      console.log("Next question preparation completed successfully");
    } catch (error) {
      console.error("Error preparing next question:", error);
      setModalData({ type: "SAVING_ANSWER", isOpen: false });
      // Only show media permission modal if we don't have media stream
      if (!mediaStream) {
        showMediaPermissionModal();
      }
    }
  };

  const handleExit = () => {
    setInterviewExitModal(true);
  };

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      if (!ModalData.isOpen) {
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
    // Check if we're on the client side before accessing localStorage
    if (mounted && typeof window !== "undefined") {
      const token = localStorage.getItem("attendeeToken");
      if (!token) {
        router.push(`/take-interview/${interview_id}/verify`);
        return;
      }
    }

    // Media stream initialization is now handled in the separate useEffect above
    // No need to start recording here as it will be handled when questions load
  }, [mounted]);

  React.useEffect(() => {
    console.log(
      "Question changed - Preparing for question index:",
      currentQueIndex,
    );

    // Don't start anything if we don't have questions, mediaStream, or if not mounted
    if (!questionlinks[currentQueIndex] || !mediaStream || !mounted) {
      console.warn(
        "Cannot proceed: missing questionlinks, mediaStream, or not mounted yet",
      );
      return;
    }

    // Only auto-initialize for the very first question (index 0)
    // All other question transitions should be handled by prepareNextQuestion
    if (currentQueIndex === 0) {
      // Stop any previous recording
      if (
        mediaRecorder.current &&
        mediaRecorder.current.state === "recording"
      ) {
        console.log("Stopping previous audio recording");
        mediaRecorder.current.stop();
      }
      if (
        videoRecorder.current &&
        videoRecorder.current.state === "recording"
      ) {
        console.log("Stopping previous video recording");
        videoRecorder.current.stop();
      }

      // Clear previous blobs and recorder state
      setAudioBlob(undefined);
      setVideoBlob(undefined);
      setIsRecorderReady(false);

      const initializeFirstQuestion = async () => {
        try {
          console.log("Initializing first question (index 0)");

          // First, set up and start recording
          await startRecording();

          // Wait for recorder to be ready
          let waitCount = 0;
          const maxWait = 20; // 4 seconds max wait

          while (!isRecorderReady && waitCount < maxWait) {
            await new Promise((resolve) => setTimeout(resolve, 200));
            waitCount++;
            console.log(`Waiting for recorder... ${waitCount}/${maxWait}`);
          }

          if (!isRecorderReady) {
            console.error("Recorder failed to initialize after waiting");
            // Don't show media permission modal if media stream exists - it's likely a different issue
            if (!mediaStream) {
              showMediaPermissionModal();
            } else {
              console.error(
                "Recorder initialization failed despite having media stream",
              );
            }
            return;
          }

          console.log(
            "Recorder is ready, now playing audio for first question",
          );

          // Now that recording is ready, load and play the question audio
          const audioUrl =
            questionlinks[currentQueIndex]?.video_url ||
            questionlinks[currentQueIndex]?.audio_url ||
            questionlinks[currentQueIndex]?.audio;

          if (audioRef.current && audioUrl) {
            audioRef.current.src = audioUrl;
            audioRef.current.load();
            await audioRef.current.play();
            console.log(
              "Audio loaded and playing for first question:",
              currentQueIndex,
            );
          }

          // Clear pending question change flag
          setPendingQuestionChange(false);
        } catch (error) {
          console.error("Error in first question initialization:", error);
          // Only show media permission modal if we don't have media stream
          if (!mediaStream) {
            showMediaPermissionModal();
          }
        }
      };

      initializeFirstQuestion();
    } else {
      console.log(
        "Question index is not 0, skipping auto-initialization. Question transitions handled by prepareNextQuestion.",
      );
    }
  }, [currentQueIndex, questionlinks, mediaStream, mounted]);

  // Separate effect for handling recorder ready state changes
  React.useEffect(() => {
    console.log("Recorder ready state changed:", isRecorderReady);
  }, [isRecorderReady]);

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
      // Stop all recording first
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

      // Stop all media streams
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
        setMediaStream(null);
      }

      console.log("Media permissions turned off and streams cleaned up");
      logout();
      setInterviewExitModal(false);
    } catch (error) {
      console.error("Error during interview exit cleanup:", error);
      logout();
      setInterviewExitModal(false);
    }
  };

  // Cleanup effect to prevent memory leaks
  React.useEffect(() => {
    return () => {
      console.log("Component unmounting - cleaning up resources");

      // Stop all recordings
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

      // Stop all media streams
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
      }

      // Clean up audio elements
      if (audioRef.current) {
        audioRef.current.src = "";
      }
    };
  }, []);

  // Helper function to safely show media permission modal
  const showMediaPermissionModal = () => {
    // Only show the modal if we don't have a media stream
    if (!mediaStream) {
      setModalData({ type: "MEDIA_NOT_ENABLED", isOpen: true });
    } else {
      console.warn(
        "Media permission modal was requested but media stream is available",
      );
    }
  };

  // Effect to auto-close media permission modal when media stream becomes available
  React.useEffect(() => {
    if (
      mediaStream &&
      ModalData.isOpen &&
      ModalData.type === "MEDIA_NOT_ENABLED"
    ) {
      console.log("Media stream is now available, closing permission modal");
      setModalData({ type: "MEDIA_NOT_ENABLED", isOpen: false });
    }
  }, [mediaStream, ModalData.isOpen, ModalData.type]);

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
              <CompanyLogo
                companyProfile={data?.data?.company_profile}
                companyName={data?.data?.company_name}
              />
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
          <div className="w-full h-full flex items-center justify-center">
            {/* Audio-only interview interface */}
            <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-xl w-full h-[70%] flex items-center justify-center shadow-lg">
              <div className="text-white text-center px-8">
                <div className="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold mb-3">Audio Interview</h3>
                <p className="text-lg text-gray-200 mb-4">
                  Question {currentQueIndex + 1} of {questionlinks.length}
                </p>
                <p className="text-gray-300 mb-6">
                  Listen carefully to the question and provide your answer
                </p>
                <div className="bg-white/10 rounded-lg px-4 py-3 inline-block">
                  <div className="flex items-center gap-2 text-sm">
                    {isPlaying ? (
                      <>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span>Question playing...</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>Ready to listen</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Question Audio - Hidden but functional */}
            {questionlinks[currentQueIndex]?.video_url ||
            questionlinks[currentQueIndex]?.audio_url ||
            questionlinks[currentQueIndex]?.audio ? (
              <audio
                key={
                  questionlinks[currentQueIndex]?.video_url ||
                  questionlinks[currentQueIndex]?.audio_url ||
                  questionlinks[currentQueIndex]?.audio
                }
                autoPlay
                preload="auto"
                onPlay={() => {
                  console.log(
                    "Audio started playing for question",
                    currentQueIndex,
                  );
                  setIsPlaying(true);
                }}
                onError={(e) => {
                  console.error("Audio failed to load:", e.currentTarget.error);
                }}
                onEnded={() => {
                  console.log("Audio playback ended");
                  setIsPlaying(false);
                }}
                ref={audioRef}
                style={{ display: "none" }}
              >
                <source
                  src={
                    questionlinks[currentQueIndex]?.video_url ||
                    questionlinks[currentQueIndex]?.audio_url ||
                    questionlinks[currentQueIndex]?.audio
                  }
                  type="audio/mpeg"
                />
                <source
                  src={
                    questionlinks[currentQueIndex]?.video_url ||
                    questionlinks[currentQueIndex]?.audio_url ||
                    questionlinks[currentQueIndex]?.audio
                  }
                  type="audio/wav"
                />
                <source
                  src={
                    questionlinks[currentQueIndex]?.video_url ||
                    questionlinks[currentQueIndex]?.audio_url ||
                    questionlinks[currentQueIndex]?.audio
                  }
                  type="audio/webm"
                />
                <source
                  src={
                    questionlinks[currentQueIndex]?.video_url ||
                    questionlinks[currentQueIndex]?.audio_url ||
                    questionlinks[currentQueIndex]?.audio
                  }
                  type="audio/ogg"
                />
                Your browser does not support the audio element.
              </audio>
            ) : null}
          </div>

          <div className=" overflow-clip flex items-center ">
            {/* Candidate's own video preview */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="bg-gray-800 rounded-xl w-full h-[70%] flex items-center justify-center relative">
                {mediaStream && (
                  <video
                    autoPlay
                    muted
                    playsInline
                    ref={(video) => {
                      if (video && mediaStream) {
                        video.srcObject = mediaStream;
                      }
                    }}
                    className="w-full h-full object-cover rounded-xl"
                  />
                )}
                <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-2 py-1 rounded">
                  {!isMuted ? "🎤 Recording..." : "🔇 Microphone muted"}
                </div>
              </div>
            </div>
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
              {/* Removed video enable/disable button */}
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

// Robust CompanyLogo component with fallback handling to prevent 403 spam
const CompanyLogo = ({
  companyProfile,
  companyName,
}: {
  companyProfile?: string;
  companyName?: string;
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [imageSrc, setImageSrc] = React.useState<string | undefined>(
    companyProfile,
  );
  const [hasTriedFallback, setHasTriedFallback] = React.useState(false);

  React.useEffect(() => {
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
      <div className="w-[150px] h-[100px] bg-gray-700 flex items-center justify-center rounded border text-white">
        <span className="text-xs text-center px-2">
          {companyName || "Company"} Logo
        </span>
      </div>
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={`${companyName || "Company"} logo`}
      width={150}
      height={100}
      className="bg-white rounded border"
      onError={handleImageError}
      priority
      onLoad={() => {
        console.log("Company logo loaded successfully:", imageSrc);
      }}
    />
  );
};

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
