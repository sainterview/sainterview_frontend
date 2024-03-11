"use client";
import React from "react";
import Modal from "@/components/custom/modal";
import {
  ChooseTypeModal,
  BasicDetailsModal,
  CustomisedQuestionsModal,
  CustomRemarks,
  ChooseAvatarModal,
  InviteModal,
} from "@/components/create-interview/";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BottomBar from "@/components/create-interview/BottomBar";
import { useData } from "@/context/CreateInterviewContext";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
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
  const Component = componentsMap[slug] || (() => <Modal>fd</Modal>);

  const router = useRouter();
  const { state, dispatch } = useData();

  const getNextRoute = (currentRoute: string) => {
    switch (currentRoute) {
      case "choose-interview-type":
        return "/dashboard/popups/basic-interview-details";
      case "basic-interview-details":
        return "/dashboard/popups/add-custom-questions";
      case "add-custom-questions":
        return "/dashboard/popups/add-custom-interview-remarks";
      case "add-custom-interview-remarks":
        return "/dashboard/popups/choose-interview-avatar";
      case "choose-interview-avatar":
        return "/dashboard/popups/add-participants";
      default:
        return "/dashboard/popups/basic-interview-details";
    }
  };
  const onNext = () => {
    if (slug != "add-participants") {
      const nextRoute = getNextRoute(slug);
      router.push(nextRoute);
    } else {
      console.log("Add Participants");
      createInterview();
    }
  };

  const onBack = () => {
    router.back();
  };

  const createInterview = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_BASE_URL}/interview`,
        {
          industry: state.basicDetails.industry,
          job_role: state.basicDetails.jobRole,
          designation: state.basicDetails.designation,
          job_level: state.basicDetails.jobLevel,
          tags: state.basicDetails.parameters,
          avatar_id: state.avatar,
          questions: state.customQuestions.customQuestionsList,
          question_count: state.customQuestions.customQuestionsList?.length,
          job_description: state.customRemarks.jobdescription,
          intervıwer_name: state.customRemarks.nameOnScreen,
          participants: state.invitationDetails.endDate,
          start_date: state.invitationDetails.startDate,
          end_date: state.invitationDetails.endDate,
        },
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJRCI6Ik9STjM2MiIsImVtYWlsIjoiYW1hem9uQHRlc3QuY29tIiwiZXhwIjoxNzEwMTc5MTE3fQ.oTg3e3m1lvSWr29tgZfFgxr0F7YlmQ2RD7C9mTVg70M`,
            "Content-Type": "application/json", // Adjust content type if needed
          },
        },
      );

      // Handle success
      console.log("Interview created successfully:", response.data);
    } catch (error) {
      // Handle errors
      console.error("Error creating interview:", error);
    }
  };

  return (
    <Modal
      type="interview"
      bottomBar={<BottomBar onNext={onNext} onBack={onBack} />}
    >
      <Component />
    </Modal>
  );
}
