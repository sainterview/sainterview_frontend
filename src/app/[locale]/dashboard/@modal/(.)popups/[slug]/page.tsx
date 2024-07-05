"use client";
import React, { useState } from "react";
import Modal from "@/components/custom/modal";
import {
  ChooseTypeModal,
  BasicDetailsModal,
  CustomisedQuestionsModal,
  CustomRemarks,
  ChooseAvatarModal,
  InviteModal,
} from "@/components/create-interview/";
import { useRouter } from "next/navigation";
import BottomBar from "@/components/create-interview/BottomBar";
import { useData } from "@/context/CreateInterviewContext";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import toast from "react-hot-toast";
import { PreviewDataType, PreviewResponseType } from "@/types/interview";

interface ComponentsMap {
  [key: string]: React.ComponentType<any>;
}

const componentsMap: ComponentsMap = {
  "choose-interview-type": ChooseTypeModal,
  "basic-interview-details": BasicDetailsModal,
  "add-custom-questions": CustomisedQuestionsModal,
  "add-custom-interview-remarks": CustomRemarks,
  "choose-interview-avatar": ChooseAvatarModal,
  "add-participants": InviteModal,
};

export default function PhotoModal({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const Component = componentsMap[slug] || (() => <Modal>Invalid step</Modal>);

  const [loader, setLoader] = useState(false);

  const router = useRouter();
  const { state, dispatch } = useData();

  const getNextRoute = (currentRoute: string) => {
    switch (currentRoute) {
      case "choose-interview-type":
        return "/dashboard/popups/basic-interview-details";
      case "basic-interview-details":
        if (
          state.basicDetails.industry === "" ||
          state.basicDetails.department === "" ||
          state.basicDetails.jobLevel === "" ||
          state.basicDetails.jobRole === "" ||
          state.basicDetails.designation === "" ||
          !state.basicDetails.parameters ||
          state.basicDetails.parameters.length === 0
        ) {
          toast.error("Required fields missing");
          return "/dashboard/popups/basic-interview-details";
        } else if (state.basicDetails.parameters.length < 5) {
          toast.error("Please Select atleast 5 parameters");
          return "/dashboard/popups/basic-interview-details";
        } else {
          return "/dashboard/popups/add-custom-questions";
        }
      case "add-custom-questions":
        if (state.customQuestions.generated_questions_count === 0) {
          toast.error("Enter Question Count");
          return "/dashboard/popups/add-custom-questions";
        } else {
          return "/dashboard/popups/add-custom-interview-remarks";
        }
      case "add-custom-interview-remarks":
        if (
          state.customRemarks.jobdescription === "" ||
          state.customRemarks.closingRemarks === "" ||
          state.customRemarks.openingRemarks === "" ||
          state.customRemarks.culturalFit == ""
        ) {
          toast.error("Required fields missing");
          return "/dashboard/popups/add-custom-interview-remarks";
        } else {
          return "/dashboard/popups/choose-interview-avatar";
        }
      case "choose-interview-avatar":
        return "/dashboard/popups/add-participants";
      default:
        return "/dashboard/popups/basic-interview-details";
    }
  };

  const onNext = () => {
    if (slug !== "add-participants") {
      const nextRoute = getNextRoute(slug);
      router.push(nextRoute);
    } else {
      if (state.invitationDetails.participants.length === 0) {
        toast.error("Please add at least one participant");
      } else if (
        state.invitationDetails.startDate > state.invitationDetails.endDate
      ) {
        toast.error("Check the Dates!");
      } else if (
        isNaN(Date.parse(state.invitationDetails.startDate.toString())) ||
        isNaN(Date.parse(state.invitationDetails.endDate.toString()))
      ) {
        toast.error("Invalid Dates!");
      } else {
        createInterviewPreview();
      }
    }
  };

  const onBack = () => {
    router.back();
  };

  const createInterviewPreview = async () => {
    try {
      setLoader(true);
      const token = localStorage.getItem("jwtToken");
      const response = await axios.post<PreviewResponseType>(
        `${API_BASE_URL}/interview/preview`,
        {
          industry: state.basicDetails.industry,
          job_role: state.basicDetails.jobRole,
          job_description: state.customRemarks.jobdescription,
          designation: state.basicDetails.designation,
          job_level: state.basicDetails.jobLevel,
          avatar_id: state.avatar.id,
          generated_questions_count: String(
            state.customQuestions.generated_questions_count,
          ),
          participants: state.invitationDetails.participants,
          parameters: state.basicDetails.parameters,
          extra_questions: state.customQuestions.customQuestionsList,
          start_time: state.invitationDetails.startDate,
          end_time: state.invitationDetails.endDate,
          // interviewer_name: state.customRemarks.nameOnScreen,
          opening_remarks: state.customRemarks.openingRemarks,
          closing_remarks: state.customRemarks.closingRemarks,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        },
      );
      if (response.status === 200) {
        sessionStorage.clear();
        setLoader(false);
        const previewData: PreviewDataType = {
          industry: state.basicDetails.industry,
          department: state.basicDetails.department,
          job_role: state.basicDetails.jobRole,
          designation: state.basicDetails.designation,
          mode: state.basicDetails.mode,
          rating_scale: state.basicDetails.ratingScale,
          job_level: state.basicDetails.jobLevel,
          parameters: state.basicDetails.parameters,

          job_description: state.customRemarks.jobdescription,
          cultural_fit: state.customRemarks.culturalFit,
          opening_remarks: state.customRemarks.openingRemarks,
          closing_remarks: state.customRemarks.closingRemarks,
          interviewer_name: state.customRemarks.nameOnScreen,

          avatar_url: state.avatar.thumbnailUrl,
          avatar_id: state.avatar.id,

          generated_questions_count:
            state.customQuestions.generated_questions_count,
          generated_questions: response.data.data.generated_questions,
          extra_questions: response.data.data.extra_questions,

          participants: state.invitationDetails.participants,
          start_date: state.invitationDetails.startDate,
          end_date: state.invitationDetails.endDate,
        };
        sessionStorage.setItem("previewData", JSON.stringify(previewData));
        console.log(sessionStorage.getItem("previewData"));
        const interview_id = response.data.data.id;
        router.push(`/dashboard/interview/edit-interview/${interview_id}`);
      } else {
        setLoader(false);
        toast.error("Error creating interview", { position: "top-right" });
      }
    } catch (error) {
      setLoader(false);
      toast.error("Error creating interview", { position: "top-right" });
      console.error("Error creating interview:", error);
    }
  };

  return (
    <Modal
      type="interview"
      bottomBar={<BottomBar onNext={onNext} onBack={onBack} loading={loader} />}
    >
      <Component />
    </Modal>
  );
}
