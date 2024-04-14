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
import Link from "next/link";
import { useRouter } from "next/navigation";
import BottomBar from "@/components/create-interview/BottomBar";
import { useData } from "@/context/CreateInterviewContext";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import { useNotification } from "@/context/NotificationContext";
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

  const [loader, setLoader] = useState(false);

  const router = useRouter();
  const { state, dispatch } = useData();

  const { notify } = useNotification();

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
      setLoader(true);
      const token = localStorage.getItem("jwtToken");
      const formData = new FormData();
      formData.append("industry", state.basicDetails.industry);
      formData.append("job_role", state.basicDetails.jobRole);
      formData.append("job_description", state.customRemarks.jobdescription);
      formData.append("designation", state.basicDetails.designation);
      formData.append("job_level", state.basicDetails.jobLevel);
      formData.append("avatar_id", String(state.avatar));
      formData.append(
        "generated_questions_count",
        String(state.customQuestions.generated_questions_count),
      );
      formData.append(
        "participants",
        JSON.stringify(state.invitationDetails.participants),
      );
      formData.append(
        "parameters",
        JSON.stringify(state.basicDetails.parameters),
      );
      formData.append(
        "extra_questions",
        JSON.stringify(state.customQuestions.customQuestionsList),
      );
      formData.append(
        "start_time",
        state.invitationDetails.startDate.toISOString(),
      );

      formData.append(
        "end_time",
        state.invitationDetails.endDate.toISOString(),
      );
      formData.append("intervıwer_name", state.customRemarks.nameOnScreen);
      if (state.customRemarks.CompanyLogo) {
        formData.append("company_logo", state.customRemarks.CompanyLogo);
      }

      const response = await axios.post(`${API_BASE_URL}/interview`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*",
        },
      });
      if (response.status === 200) {
        setLoader(false);
        router.push("/dashboard/interview");
      } else {
        setLoader(false);
        console.log(response);
        notify("error", "Error creating interview");
      }
    } catch (error) {
      // Handle errors
      setLoader(false);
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
