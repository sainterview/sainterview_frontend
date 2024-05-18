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
import { useNotification } from "@/context/NotificationContext";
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

  const { notify } = useNotification();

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
          notify("error", "Required Fields not found");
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
          notify("error", "Enter Question Count");
          return "/dashboard/popups/add-custom-questions";
        } else {
          return "/dashboard/popups/add-custom-interview-remarks";
        }
      case "add-custom-interview-remarks":
        if (state.customRemarks.jobdescription == "") {
          toast.error("Enter Job Description", { position: "top-right" });
          notify("error", "Enter Job Description");
          return "/dashboard/popups/add-custom-interview-remarks";
        } else {
          return "/dashboard/popups/choose-interview-avatar";
        }
      case "choose-interview-avatar":
        // if (false) {
        //   toast.error("Avatar not selected", { position: "top-right" });
        //   notify("error", "Select Avatar");
        //   return "/dashboard/popups/choose-interview-avatar";
        // } else {
        return "/dashboard/popups/add-participants";
      // }
      default:
        return "/dashboard/popups/basic-interview-details";
    }
  };
  const onNext = () => {
    if (slug != "add-participants") {
      const nextRoute = getNextRoute(slug);
      router.push(nextRoute);
    } else {
      if (state.invitationDetails.participants.length == 0) {
        toast.error("Please add atleast one participant", {
          position: "top-right",
        });
        notify("error", "Please add atleast one participant");
        return;
      } else if (
        state.invitationDetails.startDate > state.invitationDetails.endDate
      ) {
        toast.error("Check the Dates !", { position: "top-right" });
        notify("error", "Check the Dates !");
        return;
      } else if (
        isNaN(Date.parse(state.invitationDetails.startDate.toString())) ||
        isNaN(Date.parse(state.invitationDetails.endDate.toString()))
      ) {
        toast.error("Dates not found !", { position: "top-right" });
        notify("error", "Check the Dates !");
        return;
      } else {
        console.log(state.invitationDetails.startDate);
        console.log("Add Participants");
        createInterview();
      }
    }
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
        notify("error", "Error creating interview");
      }
    } catch (error) {
      // Handle errors
      setLoader(false);
      notify("error", "Error creating interview");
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
