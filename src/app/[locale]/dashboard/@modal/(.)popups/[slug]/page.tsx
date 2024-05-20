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

  const getNextRoute = (currentRoute: string) => {
    switch (currentRoute) {
      case "choose-interview-type":
        return "/dashboard/popups/basic-interview-details";
      case "basic-interview-details":
        if (
          (state.basicDetails.industry === "" &&
            state.basicDetails.department === "" &&
            state.basicDetails.jobLevel === "" &&
            state.basicDetails.jobRole === "" &&
            state.basicDetails.designation === "" &&
            state.basicDetails.parameters === null) ||
          state.basicDetails.parameters.length == 0
        ) {
          toast.error("Required Fields not found", { position: "top-right" });
          return "/dashboard/popups/basic-interview-details";
        } else {
          return "/dashboard/popups/add-custom-questions";
        }
      case "add-custom-questions":
        if (
          state.customQuestions.generated_questions_count == null ||
          state.customQuestions.generated_questions_count == ""
        ) {
          toast.error("Enter Question Count", { position: "top-right" });
          return "/dashboard/popups/add-custom-questions";
        } else {
          return "/dashboard/popups/add-custom-interview-remarks";
        }
      case "add-custom-interview-remarks":
        if (state.customRemarks.jobdescription == "") {
          toast.error("Enter Job Description", { position: "top-right" });
          return "/dashboard/popups/add-custom-interview-remarks";
        } else {
          return "/dashboard/popups/choose-interview-avatar";
        }
      case "choose-interview-avatar":
        return "/dashboard/popups/add-participants";
      case "add-participants":
        if (state.invitationDetails.participants.length == 0) {
          toast.error("Please add atleast one participant", {
            position: "top-right",
          });
          return "/dashboard/popups/add-participants";
        } else if (
          state.invitationDetails.startDate > state.invitationDetails.endDate
        ) {
          toast.error("Check the Dates !", { position: "top-right" });
          return "/dashboard/popups/add-participants";
        } else if (
          isNaN(Date.parse(state.invitationDetails.startDate.toString())) ||
          isNaN(Date.parse(state.invitationDetails.endDate.toString()))
        ) {
          toast.error("Dates not found !", { position: "top-right" });
          return "/dashboard/popups/add-participants";
        } else {
          return "/dashboard/interview/edit-interview/10";
        }
      default:
        return "/dashboard/popups/basic-interview-details";
    }
  };

  const onNext = () => {
    const nextRoute = getNextRoute(slug);
    router.push(nextRoute);
  };

  const onBack = () => {
    router.back();
  };

  const createInterview = async () => {
    try {
      setLoader(true);
      const token = localStorage.getItem("jwtToken");
      const response = await axios.post(
        `${API_BASE_URL}/interview`,
        {
          industry: state.basicDetails.industry,
          job_role: state.basicDetails.jobRole,
          job_description: state.customRemarks.jobdescription,
          designation: state.basicDetails.designation,
          job_level: state.basicDetails.jobLevel,
          avatar_id: state.avatar,
          generated_questions_count: parseInt(
            state.customQuestions.generated_questions_count,
          ),
          participants: state.invitationDetails.participants,
          parameters: state.basicDetails.parameters,
          extra_questions: state.customQuestions.customQuestionsList,
          start_time: state.invitationDetails.startDate,
          end_time: state.invitationDetails.endDate,
          interviwer_name: state.customRemarks.nameOnScreen,
          opening_remarks: state.customRemarks.openingRemarks,
          closing_remarks: state.customRemarks.closingRemarks,
          // company_logo: state.customRemarks.CompanyLogo,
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
        setLoader(false);
        router.push("/dashboard/interview");
      } else {
        setLoader(false);
        console.log(response);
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
