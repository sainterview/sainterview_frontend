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
  IconVideo,
  IconVideoOff,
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

  const fetcher = (url: string) => {
    const token = localStorage.getItem("attendeeToken");
    const headers = token
      ? { Authorization: `Bearer ${token}` }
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
  const [isRecordingStarted, setIsRecordingStarted] = React.useState(false);
  const [isQuestionPlayed, setIsQuestionPlayed] = React.useState(false);
  const [mediaPermissionsReady, setMediaPermissionsReady] =
    React.useState(false);

  const router = useRouter();

  React.useEffect(() => {
    console.log("🎯 STAGE: Interview data received", data);
    if (data && data.data && data.data.questions) {
      console.log("📋 STAGE: Setting question links", data.data.questions);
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

  // Declare these outside to persist between calls
  const audioChunks = useRef<BlobPart[]>([]);
  const videoChunks = useRef<BlobPart[]>([]);
  const recordingStream = useRef<MediaStream | null>(null);

  const startRecording = () => {
    console.log("🎬 STAGE: Starting recording process");
    console.log(
      "🔍 STAGE: Checking existing recorders - Audio:",
      !!mediaRecorder.current,
      "Video:",
      !!videoRecorder.current,
    );

    // Stop and clean up any existing recorders first
    if (mediaRecorder.current && mediaRecorder.current.state !== "inactive") {
      console.log("🛑 STAGE: Stopping existing audio recorder");
      mediaRecorder.current.stop();
    }
    if (videoRecorder.current && videoRecorder.current.state !== "inactive") {
      console.log("🛑 STAGE: Stopping existing video recorder");
      videoRecorder.current.stop();
    }
    if (recordingStream.current) {
      console.log("🛑 STAGE: Stopping existing media stream");
      recordingStream.current.getTracks().forEach((track) => track.stop());
    }

    // Reset chunks for new recording
    audioChunks.current = [];
    videoChunks.current = [];
    console.log("🔄 STAGE: Reset audio and video chunks");

    // Clear any existing blobs to ensure fresh recording
    setAudioBlob(undefined);
    setVideoBlob(undefined);
    console.log(
      "🧹 STAGE: Cleared existing audio and video blobs for fresh recording",
    );

    const startVideoRecording = () => {
      console.log("🎥 STAGE: Requesting video recording permissions");
      const videoConstraints: MediaStreamConstraints = {
        video: true,
        audio: true,
      };
      console.log("🔧 STAGE: Video constraints set", videoConstraints);

      navigator.mediaDevices
        .getUserMedia(videoConstraints)
        .then((mediaStream: MediaStream) => {
          console.log(
            "✅ STAGE: Media stream obtained successfully",
            mediaStream,
          );
          recordingStream.current = mediaStream; // Store reference

          const videoTrack: MediaStreamTrack = mediaStream.getVideoTracks()[0];
          const audioTrack: MediaStreamTrack = mediaStream.getAudioTracks()[0];
          console.log("🎵 STAGE: Audio track extracted", audioTrack);
          console.log("📹 STAGE: Video track extracted", videoTrack);

          // Combine video and audio tracks into a new MediaStream
          const combinedStream: MediaStream = new MediaStream([
            videoTrack,
            audioTrack,
          ]);
          console.log("🔗 STAGE: Combined stream created", combinedStream);

          const audioStream: MediaStream = new MediaStream([audioTrack]);
          console.log("🎙️ STAGE: Audio stream created", audioStream);

          // Create audio recorder with timeslice for continuous recording
          mediaRecorder.current = new MediaRecorder(audioStream, {
            mimeType: "audio/webm",
          });
          console.log(
            "🎙️ STAGE: Audio recorder created with MIME type audio/webm",
          );

          mediaRecorder.current.ondataavailable = (e) => {
            console.log(
              "📊 STAGE: Audio data chunk received",
              e.data.size,
              "bytes",
            );
            audioChunks.current.push(e.data);
          };

          mediaRecorder.current.onstop = () => {
            console.log("⏹️ STAGE: Audio recording stopped, creating blob");
            const audioBlob: Blob = new Blob(audioChunks.current, {
              type: "audio/webm",
            });
            console.log(
              "🎵 STAGE: Audio blob created",
              audioBlob.size,
              "bytes",
            );
            console.log(
              "🎵 STAGE: Audio blob ID (timestamp):",
              Date.now(),
              "for question",
              currentQueIndex,
            );
            setAudioBlob(audioBlob);
          };

          // Create video recorder with timeslice for continuous recording
          videoRecorder.current = new MediaRecorder(combinedStream, {
            mimeType: "video/webm",
          });
          console.log(
            "📹 STAGE: Video recorder created with MIME type video/webm",
          );

          videoRecorder.current.ondataavailable = (e) => {
            console.log(
              "📊 STAGE: Video data chunk received",
              e.data.size,
              "bytes",
            );
            videoChunks.current.push(e.data);
          };

          videoRecorder.current.onstop = () => {
            console.log("⏹️ STAGE: Video recording stopped, creating blob");
            const videoBlob: Blob = new Blob(videoChunks.current, {
              type: "video/webm",
            });
            console.log(
              "📹 STAGE: Video blob created",
              videoBlob.size,
              "bytes",
            );
            console.log(
              "📹 STAGE: Video blob ID (timestamp):",
              Date.now(),
              "for question",
              currentQueIndex,
            );
            setVideoBlob(videoBlob);
          };

          // Add error handlers
          mediaRecorder.current.onerror = (event) => {
            console.error("❌ STAGE: Audio recorder error:", event);
          };

          videoRecorder.current.onerror = (event) => {
            console.error("❌ STAGE: Video recorder error:", event);
          };

          // Start recording with 1 second timeslice for continuous data
          console.log("▶️ STAGE: Starting audio recording with 1s timeslice");
          mediaRecorder.current.start(1000); // Request data every 1 second

          console.log("▶️ STAGE: Starting video recording with 1s timeslice");
          videoRecorder.current.start(1000); // Request data every 1 second

          console.log("✅ STAGE: Both recorders started successfully");
          console.log(
            "✅ STAGE: Audio recorder state:",
            mediaRecorder.current.state,
          );
          console.log(
            "✅ STAGE: Video recorder state:",
            videoRecorder.current.state,
          );

          // Health check after 2 seconds to ensure recording is working
          setTimeout(() => {
            console.log("🔍 STAGE: Recording health check after 2 seconds");
            console.log(
              "🔍 STAGE: Audio recorder state:",
              mediaRecorder.current?.state,
            );
            console.log(
              "🔍 STAGE: Video recorder state:",
              videoRecorder.current?.state,
            );
            console.log(
              "🔍 STAGE: Audio chunks collected:",
              audioChunks.current.length,
            );
            console.log(
              "🔍 STAGE: Video chunks collected:",
              videoChunks.current.length,
            );
          }, 2000);
        })
        .catch((err) => {
          console.error(
            "❌ STAGE: Error accessing media devices for video and audio",
            err,
          );
          console.error(
            "❌ STAGE: Media permission denied or device unavailable",
          );
        });
    };
    // startAudioRecording();
    startVideoRecording();
  };

  const stopRecording = () => {
    console.log("🛑 STAGE: Stop recording initiated");
    console.log(
      "🔍 STAGE: Current recorder states - Audio:",
      mediaRecorder.current?.state,
      "Video:",
      videoRecorder.current?.state,
    );

    // stopSpeechRecognition();
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      console.log("🛑 STAGE: Stopping audio recorder");
      mediaRecorder.current.stop();
    }
    if (videoRecorder.current && videoRecorder.current.state === "recording") {
      console.log("🛑 STAGE: Stopping video recorder");
      videoRecorder.current.stop();
    }

    // Clean up the recording stream
    if (recordingStream.current) {
      console.log("🛑 STAGE: Stopping recording media stream tracks");
      recordingStream.current.getTracks().forEach((track) => {
        console.log("🛑 STAGE: Stopping track:", track.kind, track.label);
        track.stop();
      });
      recordingStream.current = null;
    }

    console.log("✅ STAGE: All recorders and streams stopped");
  };

  const playCurrentQuestion = () => {
    console.log("🎬 STAGE: Playing current question - index:", currentQueIndex);
    console.log("🎬 STAGE: Question data:", questionlinks[currentQueIndex]);
    console.log("🎬 STAGE: Media permissions ready:", mediaPermissionsReady);
    console.log(
      "🔍 STAGE: Recording started flag at play time:",
      isRecordingStarted,
    );
    console.log(
      "🔍 STAGE: Question played flag at play time:",
      isQuestionPlayed,
    );

    // If there's a video, play it
    if (questionlinks[currentQueIndex]?.video && videoRef.current) {
      console.log("🎥 STAGE: Playing video question");
      console.log("🎥 STAGE: Video ref current:", !!videoRef.current);
      videoRef.current.play().catch((error) => {
        console.error("Error playing video:", error);
      });
    }
    // If there's audio (and no video or video failed), play audio
    else if (questionlinks[currentQueIndex]?.audio_url && audioRef.current) {
      console.log("🎵 STAGE: Playing audio question");
      console.log("🎵 STAGE: Audio ref current:", !!audioRef.current);
      console.log(
        "🎵 STAGE: Audio URL:",
        questionlinks[currentQueIndex]?.audio_url,
      );
      audioRef.current.play().catch((error) => {
        console.error("Error playing audio:", error);
      });
    } else {
      console.log("⚠️ STAGE: No video or audio available for current question");
      console.log(
        "⚠️ STAGE: Video available:",
        !!questionlinks[currentQueIndex]?.video,
      );
      console.log(
        "⚠️ STAGE: Audio available:",
        !!questionlinks[currentQueIndex]?.audio_url,
      );
      console.log("⚠️ STAGE: Video ref:", !!videoRef.current);
      console.log("⚠️ STAGE: Audio ref:", !!audioRef.current);
      return;
    }

    setIsQuestionPlayed(true);
    console.log("✅ STAGE: Question playback initiated - flags updated");
  };

  const repeatQuestion = () => {
    console.log("🔄 STAGE: Repeat question requested");
    playCurrentQuestion();
  };

  React.useEffect(() => {
    console.log(
      "🎛️ STAGE: Media settings changed - Video:",
      isVideoEnabled,
      "Audio muted:",
      isMuted,
    );
    console.log("🔍 STAGE: Currently recording:", isRecordingStarted);

    // Don't interfere with media stream if recording is active, but allow video preview setup
    if (isRecordingStarted && mediaStream) {
      console.log(
        "⚠️ STAGE: Recording in progress with existing preview - skipping media stream changes",
      );
      return;
    }

    const getUserMedia = async () => {
      console.log("🎥 STAGE: Requesting user media with constraints:");
      console.log("   - Video:", isVideoEnabled, "Audio:", !isMuted);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: isVideoEnabled,
          audio: !isMuted,
        });
        console.log("✅ STAGE: User media stream obtained", stream);
        setMediaStream(stream);
      } catch (error) {
        console.error("❌ STAGE: Error accessing user media", error);
      }
    };

    if (isVideoEnabled || isMuted) {
      console.log("🔄 STAGE: Getting user media");
      getUserMedia();
    } else {
      console.log("🔄 STAGE: Stopping existing media stream");
      if (mediaStream) {
        // Only stop display stream, not recording stream
        mediaStream.getTracks().forEach((track) => {
          if (recordingStream.current) {
            const isRecordingTrack = recordingStream.current
              .getTracks()
              .some((recordingTrack) => recordingTrack.id === track.id);
            if (!isRecordingTrack) {
              track.stop();
              console.log("✅ STAGE: Stopped display track:", track.kind);
            } else {
              console.log(
                "⚠️ STAGE: Keeping recording track active:",
                track.kind,
              );
            }
          } else {
            track.stop();
            console.log("✅ STAGE: Stopped track:", track.kind);
          }
        });
        setMediaStream(null);
        console.log("✅ STAGE: Display media stream cleared");
      }
    }

    return () => {
      if (mediaStream && !isRecordingStarted) {
        console.log("🧹 STAGE: Cleanup - stopping display media stream");
        mediaStream.getTracks().forEach((track) => {
          if (recordingStream.current) {
            const isRecordingTrack = recordingStream.current
              .getTracks()
              .some((recordingTrack) => recordingTrack.id === track.id);
            if (!isRecordingTrack) {
              track.stop();
            }
          } else {
            track.stop();
          }
        });
      }
    };
  }, [isVideoEnabled, isRecordingStarted]);

  const handlenextquestion = async () => {
    console.log("🔄 STAGE: Next question handler initiated");
    console.log("📊 STAGE: Current question index", currentQueIndex);
    console.log("📊 STAGE: Total questions", questionlinks.length);

    if (currentQueIndex <= questionlinks.length) {
      stopRecording();
      setModalData({ type: "NEXT_QUESTION", isOpen: true });

      console.log("📦 STAGE: Creating FormData for submission");
      const formData = new FormData();

      console.log("🔍 STAGE: Checking audio and video blobs");
      console.log("🎵 STAGE: Audio blob exists:", !!audioBlob);
      console.log("🎵 STAGE: Audio blob size:", audioBlob?.size, "bytes");
      console.log("🎵 STAGE: Audio blob type:", audioBlob?.type);
      console.log("📹 STAGE: Video blob exists:", !!videoBlob);
      console.log("📹 STAGE: Video blob size:", videoBlob?.size, "bytes");
      console.log("📹 STAGE: Video blob type:", videoBlob?.type);
      console.log(
        "🔍 STAGE: Audio chunks collected:",
        audioChunks.current.length,
      );
      console.log(
        "🔍 STAGE: Video chunks collected:",
        videoChunks.current.length,
      );

      // Calculate approximate duration based on typical bitrates
      if (audioBlob && audioBlob.size > 0) {
        // Approximate duration for WebM audio (assuming ~32kbps)
        const estimatedAudioDuration = (audioBlob.size * 8) / (32 * 1000);
        console.log(
          "🎵 STAGE: Estimated audio duration:",
          estimatedAudioDuration.toFixed(1),
          "seconds",
        );
      }

      if (videoBlob && videoBlob.size > 0) {
        // Approximate duration for WebM video (assuming ~500kbps)
        const estimatedVideoDuration = (videoBlob.size * 8) / (500 * 1000);
        console.log(
          "📹 STAGE: Estimated video duration:",
          estimatedVideoDuration.toFixed(1),
          "seconds",
        );
      }

      if (
        !audioBlob ||
        !videoBlob ||
        audioBlob.size === 0 ||
        videoBlob.size === 0
      ) {
        console.log(
          "❌ STAGE: Missing or empty audio/video blob - cannot proceed",
        );
        console.log("🔍 STAGE: Audio blob size:", audioBlob?.size || 0);
        console.log("🔍 STAGE: Video blob size:", videoBlob?.size || 0);

        setModalData({ type: "NO_AUDIO", isOpen: true });
        setTimeout(() => {
          setModalData({ type: "NO_AUDIO", isOpen: false });
        }, 3000);
        return; // Don't proceed with upload
      }

      console.log("📦 STAGE: Appending data to FormData");
      console.log(
        "📤 STAGE: Uploading audio blob size:",
        audioBlob!.size,
        "bytes for question",
        currentQueIndex,
      );
      console.log(
        "📤 STAGE: Uploading video blob size:",
        videoBlob!.size,
        "bytes for question",
        currentQueIndex,
      );
      formData.append("audio", audioBlob!);
      formData.append("video", videoBlob!);
      formData.append("interview_id", `${interview_id}`);
      // formData.append("recognized_text", `${recognizedSpeech}`);
      formData.append("question_id", questionlinks[currentQueIndex].id);
      console.log(
        "✅ STAGE: FormData prepared with interview_id:",
        interview_id,
        "question_id:",
        questionlinks[currentQueIndex].id,
      );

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
        console.log("🔐 STAGE: Retrieved attendee token from localStorage");
        console.log(
          "🚀 STAGE: Sending POST request to",
          `${API_BASE_URL}/attendee/response`,
        );
        console.log(
          "📤 STAGE: Request headers - Content-Type: multipart/form-data, Authorization: Bearer [token]",
        );

        await axios
          .post(`${API_BASE_URL}/attendee/response`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          })
          .then((data) => {
            console.log("📥 STAGE: Response received", data);
            console.log("📊 STAGE: Response status:", data.status);
            if (data.status === 200) {
              console.log("✅ STAGE: Response successful - status 200");
              console.log(
                "🔧 STAGE: Resetting UI state - muting audio, clearing speech",
              );
              setIsMuted(true);
              setRecognizedSpeech("");

              // Clear the blobs to prevent reuse
              setAudioBlob(undefined);
              setVideoBlob(undefined);
              console.log(
                "🧹 STAGE: Audio and video blobs cleared after successful upload",
              );

              console.log("✅ STAGE: Audio and video uploaded successfully");
              setModalData({ type: "NEXT_QUESTION", isOpen: false });

              if (currentQueIndex + 1 == questionlinks.length) {
                console.log(
                  "🏁 STAGE: Interview finished - showing completion modal",
                );
                setModalData({ type: "INTERVIEW_FINISH", isOpen: true });
              } else {
                console.log("➡️ STAGE: Moving to next question");
                setCurrentQueIndex((prevIndex) => {
                  const nextIndex = prevIndex + 1;
                  console.log(
                    "📊 STAGE: Question index changing from",
                    prevIndex,
                    "to",
                    nextIndex,
                  );
                  if (nextIndex <= questionlinks.length) {
                    return nextIndex;
                  } else {
                    return prevIndex;
                  }
                });
                console.log(
                  "📊 STAGE: Current question index after update:",
                  currentQueIndex,
                );
                console.log(
                  "📊 STAGE: Total questions remaining:",
                  questionlinks.length,
                );
                setTimeRemaining(900);
                console.log(
                  "⏰ STAGE: Timer reset to 900 seconds (15 minutes)",
                );
                console.log(
                  "🎵 STAGE: Next question audio to be played:",
                  questionlinks[currentQueIndex]?.audio_url,
                );
                console.log(
                  "🎬 STAGE: Recording will start automatically via useEffect",
                );
              }
            } else {
              console.log(
                "⚠️ STAGE: Response not successful - status:",
                data.status,
              );
              console.log("❌ STAGE: Showing error toast and logging out user");
              toast.error(
                "You have encountered an error. Please contact the administrator",
              );
              setTimeout(() => {
                logout();
              }, 3000);

              // Clear blobs even on error to prevent reuse
              setAudioBlob(undefined);
              setVideoBlob(undefined);
              console.log(
                "🧹 STAGE: Audio and video blobs cleared after error",
              );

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
                  "🎵 STAGE: Audio to be played:",
                  questionlinks[currentQueIndex]?.audio_url,
                );
                console.log(
                  "🎬 STAGE: Recording will start automatically via useEffect",
                );
              }
            }
          });
      } catch (error) {
        console.error("❌ STAGE: Network error during upload", error);
        console.log("❌ STAGE: Failed to upload audio/video to backend");
        console.log("🔄 STAGE: Continuing to next question despite error");

        // Clear blobs even on network error to prevent reuse
        setAudioBlob(undefined);
        setVideoBlob(undefined);
        console.log(
          "🧹 STAGE: Audio and video blobs cleared after network error",
        );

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
          console.log(
            "🎵 STAGE: Audio to be played:",
            questionlinks[currentQueIndex]?.audio_url,
          );
          console.log(
            "🎬 STAGE: Recording will start automatically via useEffect",
          );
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
    console.log(
      "🎥 STAGE: Video button clicked - current state:",
      isVideoEnabled,
    );
    setIsVideoEnabled((prev) => !prev);
    console.log("🔧 STAGE: Video enabled state changed to:", !isVideoEnabled);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      console.log("✅ STAGE: Video permission test successful");
      stream.getTracks().forEach((track) => track.stop());
    } catch (error) {
      console.error(
        "❌ STAGE: Error accessing media devices for video toggle",
        error,
      );
      setModalData({ ...ModalData, isOpen: true });
    }
  };

  React.useEffect(() => {
    console.log(
      "⏰ STAGE: Timer effect initialized for question index:",
      currentQueIndex,
    );
    const intervalId = setInterval(() => {
      if (!ModalData) {
        setTimeRemaining((prevTimeRemaining) => {
          const newTimeRemaining = prevTimeRemaining - 1;
          if (newTimeRemaining <= 0) {
            console.log(
              "⏰ STAGE: Timer expired! Auto-advancing to next question",
            );
            clearInterval(intervalId);
            handlenextquestion();
          }
          // Log every 30 seconds to avoid spam
          if (newTimeRemaining % 30 === 0) {
            console.log(
              "⏰ STAGE: Time remaining:",
              newTimeRemaining,
              "seconds",
            );
          }
          return newTimeRemaining;
        });
      }
    }, 1000);

    return () => {
      console.log(
        "🧹 STAGE: Timer cleanup for question index:",
        currentQueIndex,
      );
      clearInterval(intervalId);
    };
  }, [currentQueIndex, handlenextquestion, ModalData]);

  React.useEffect(() => {
    console.log("📹 STAGE: Media stream changed, updating video element");
    if (clientVdoRef.current) {
      clientVdoRef.current.srcObject = mediaStream;
      console.log("✅ STAGE: Media stream assigned to video element");
    }
    return () => {
      console.log("🧹 STAGE: Media stream cleanup - stopping recorders");
      if (
        mediaRecorder.current &&
        mediaRecorder.current.state === "recording"
      ) {
        console.log("🛑 STAGE: Cleanup - stopping audio recorder");
        mediaRecorder.current.stop();
      }
      if (
        videoRecorder.current &&
        videoRecorder.current.state === "recording"
      ) {
        console.log("🛑 STAGE: Cleanup - stopping video recorder");
        videoRecorder.current.stop();
      }
    };
  }, [mediaStream]);

  // Cleanup on component unmount
  React.useEffect(() => {
    return () => {
      console.log("🧹 STAGE: Component unmounting - cleaning up all resources");
      if (
        mediaRecorder.current &&
        mediaRecorder.current.state === "recording"
      ) {
        console.log("🧹 STAGE: Unmount cleanup - stopping audio recorder");
        mediaRecorder.current.stop();
      }
      if (
        videoRecorder.current &&
        videoRecorder.current.state === "recording"
      ) {
        console.log("🧹 STAGE: Unmount cleanup - stopping video recorder");
        videoRecorder.current.stop();
      }
      if (recordingStream.current) {
        console.log("🧹 STAGE: Unmount cleanup - stopping recording stream");
        recordingStream.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  React.useEffect(() => {
    console.log("🚀 STAGE: Component mounted - checking authentication");
    const token = localStorage.getItem("attendeeToken");
    console.log(
      "🔐 STAGE: Attendee token from localStorage:",
      token ? "Found" : "Not found",
    );

    if (!token) {
      console.log("❌ STAGE: No token found - redirecting to verify page");
      router.push(`/take-interview/${interview_id}/verify`);
    }

    console.log(
      "🎬 STAGE: Initial setup complete - recording will start when question plays",
    );

    const checkMediaPermissions = async () => {
      console.log("🔍 STAGE: Checking media permissions");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        console.log("✅ STAGE: Media permissions granted");
        stream.getTracks().forEach((track) => track.stop());
        console.log("🔧 STAGE: Test media stream tracks stopped");
        setMediaPermissionsReady(true);
        console.log("✅ STAGE: Media permissions ready flag set");
      } catch (error) {
        console.error("❌ STAGE: Error accessing media devices", error);
        console.log("❌ STAGE: Media permissions denied - showing modal");
        setModalData({ ...ModalData, isOpen: true });
      }
    };
    checkMediaPermissions();
  }, []);

  React.useEffect(() => {
    console.log("🔄 STAGE: Question index changed to:", currentQueIndex);
    console.log(
      "🔄 STAGE: Previous flags - Recording started:",
      isRecordingStarted,
      "Question played:",
      isQuestionPlayed,
    );

    // Reset flags and blobs for new question
    setIsRecordingStarted(false);
    setIsQuestionPlayed(false);
    setAudioBlob(undefined);
    setVideoBlob(undefined);
    console.log("🔄 STAGE: Reset flags and cleared blobs for new question");

    // For first question, wait for media permissions
    if (currentQueIndex === 0) {
      console.log(
        "🎬 STAGE: First question detected - waiting for media permissions",
      );
      console.log(
        "🔍 STAGE: Media permissions currently ready:",
        mediaPermissionsReady,
      );
      // Will be handled by the mediaPermissionsReady useEffect
    } else {
      // For subsequent questions, play immediately
      console.log(
        "🎬 STAGE: Subsequent question detected - playing immediately",
      );
      setTimeout(() => {
        console.log("🎬 STAGE: Timeout fired for subsequent question");
        playCurrentQuestion();
      }, 500);
    }
  }, [currentQueIndex]);

  // Handle first question play when media permissions are ready
  React.useEffect(() => {
    console.log("🔍 STAGE: Media permissions status:", mediaPermissionsReady);
    console.log("🔍 STAGE: Current question index:", currentQueIndex);
    console.log("🔍 STAGE: Questions available:", questionlinks.length > 0);
    console.log("🔍 STAGE: Recording started flag:", isRecordingStarted);

    if (
      mediaPermissionsReady &&
      currentQueIndex === 0 &&
      questionlinks.length > 0 &&
      !isRecordingStarted &&
      !isQuestionPlayed
    ) {
      console.log("🎬 STAGE: All conditions met - starting first question");
      // Extra reset to ensure clean state
      setIsRecordingStarted(false);
      setIsQuestionPlayed(false);
      console.log("🔄 STAGE: Extra flag reset before first question");

      setTimeout(() => {
        console.log("🎬 STAGE: About to play first question");
        playCurrentQuestion();
      }, 800); // Slightly longer delay to ensure clean state
    } else {
      console.log("🚫 STAGE: First question conditions not met:");
      console.log("  - Media ready:", mediaPermissionsReady);
      console.log("  - Is first question:", currentQueIndex === 0);
      console.log("  - Questions available:", questionlinks.length > 0);
      console.log("  - Recording not started:", !isRecordingStarted);
      console.log("  - Question not played:", !isQuestionPlayed);
    }
  }, [mediaPermissionsReady, currentQueIndex, questionlinks.length]);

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
                preload="metadata"
                poster={data?.data.avatar?.thumbnail_path}
                onPlay={() => {
                  console.log(
                    "🎬 STAGE: Video started playing - question index:",
                    currentQueIndex,
                  );
                  console.log(
                    "🔍 STAGE: Recording started flag before check:",
                    isRecordingStarted,
                  );
                  console.log(
                    "🔍 STAGE: Media permissions ready:",
                    mediaPermissionsReady,
                  );
                  setIsPlaying(true);

                  if (!isRecordingStarted && mediaPermissionsReady) {
                    console.log(
                      "🎬 STAGE: Starting recording for current question (video)",
                    );
                    setIsRecordingStarted(true);
                    console.log("🔧 STAGE: Recording flag set to true");
                    startRecording();
                    console.log(
                      "✅ STAGE: Recording initiated for question",
                      currentQueIndex,
                    );
                  } else {
                    console.log(
                      "⏭️ STAGE: Recording not started - already started:",
                      isRecordingStarted,
                      "permissions ready:",
                      mediaPermissionsReady,
                    );
                  }
                }}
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

            {questionlinks[currentQueIndex]?.audio_url != null ? (
              <div>
                <audio
                  key={questionlinks[currentQueIndex]?.audio_url}
                  preload="metadata"
                  onPlay={(e) => {
                    console.log(
                      "🎵 STAGE: Audio started playing - question index:",
                      currentQueIndex,
                    );
                    console.log(
                      "🔍 STAGE: Recording started flag before check:",
                      isRecordingStarted,
                    );
                    console.log(
                      "🔍 STAGE: Media permissions ready:",
                      mediaPermissionsReady,
                    );

                    if (!isRecordingStarted && mediaPermissionsReady) {
                      console.log(
                        "🎬 STAGE: Starting recording for current question (audio-only)",
                      );
                      setIsRecordingStarted(true);
                      console.log("🔧 STAGE: Recording flag set to true");
                      startRecording();
                      console.log(
                        "✅ STAGE: Recording initiated for question",
                        currentQueIndex,
                        "(audio-only)",
                      );
                    } else {
                      console.log(
                        "⏭️ STAGE: Recording not started - already started:",
                        isRecordingStarted,
                        "permissions ready:",
                        mediaPermissionsReady,
                      );
                    }
                  }}
                  ref={audioRef}
                >
                  <source
                    src={questionlinks[currentQueIndex]?.audio_url}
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
                className="bg-blue-600 px-3 py-1 rounded-lg"
                onClick={() => {
                  repeatQuestion();
                }}
              >
                <p className="text-white font-semibold">Repeat Question</p>
              </button>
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
