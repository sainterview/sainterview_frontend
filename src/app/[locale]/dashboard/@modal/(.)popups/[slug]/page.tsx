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
    }
  };

  const onBack = () => {
    router.back();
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
