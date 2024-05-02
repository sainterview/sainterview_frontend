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
      if (state.invitationDetails.participants.length == 0) {
        alert("Please add atleast one participant");
        return;
      } else if (
        state.invitationDetails.startDate > state.invitationDetails.endDate
      ) {
        alert("Check the Dates !");
        return;
      } else {
        console.log("Add Participants");
        notify("error", "Error creating interview");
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
