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
  const Component = componentsMap[slug] || (() => <Modal>fdlk</Modal>);

  return (
    <Modal type="interview">
      <Component />
    </Modal>
  );
}
